import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useAuth } from '../../contexts/AuthContext';
import { getDocument, updateDocument, subscribeToDocument } from '../../firebase/firestore';
import CollaboratorList from './CollaboratorList';
import ShareModal from './ShareModal';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, 
  Save, 
  Share2, 
  MoreVertical, 
  Loader2,
  Check,
  Clock,
  FileText,
  Menu
} from 'lucide-react';
import { cn, formatRelativeTime } from '../../utils/cn';

const DocumentEditor = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [document, setDocument] = useState(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  const saveTimeoutRef = useRef(null);
  const quillRef = useRef(null);

  // Quill modules configuration - Enhanced toolbar
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  const formats = [
    'header', 'bold', 'italic', 'underline', 'strike',
    'list', 'bullet', 'indent',
    'link', 'image'
  ];

  // Fetch document on mount
  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const result = await getDocument(docId);
        if (result.success) {
          setDocument(result.data);
          setContent(result.data.content || '');
          setTitle(result.data.title || 'Untitled Document');
          setLastSaved(result.data.updatedAt);
        } else {
          toast.error('Document not found');
          navigate('/dashboard');
        }
      } catch (error) {
        toast.error('Error loading document');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [docId, navigate]);

  // Subscribe to real-time updates
  useEffect(() => {
    if (!document) return;

    const unsubscribe = subscribeToDocument(docId, (updatedDoc) => {
      if (updatedDoc) {
        setDocument(updatedDoc);
        setLastSaved(updatedDoc.updatedAt);
        
        // Update content if it's different from current content
        if (updatedDoc.content !== content && !hasUnsavedChanges) {
          setContent(updatedDoc.content || '');
        }
      }
    });

    return unsubscribe;
  }, [docId, document, content, hasUnsavedChanges]);

  // Auto-save functionality with debouncing
  const saveDocument = useCallback(async () => {
    if (!document || !hasUnsavedChanges) return;

    setSaving(true);
    
    try {
      const result = await updateDocument(docId, {
        title,
        content,
        lastUpdatedBy: user.uid
      });

      if (result.success) {
        setHasUnsavedChanges(false);
        setLastSaved(new Date());
      } else {
        toast.error('Failed to save document');
      }
    } catch (error) {
      toast.error('Error saving document');
    } finally {
      setSaving(false);
    }
  }, [docId, document, title, content, user.uid, hasUnsavedChanges]);

  // Debounced save
  useEffect(() => {
    if (hasUnsavedChanges) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      
      saveTimeoutRef.current = setTimeout(() => {
        saveDocument();
      }, 2000); // Save after 2 seconds of inactivity
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [content, title, hasUnsavedChanges, saveDocument]);

  // Handle content change
  const handleContentChange = (value) => {
    setContent(value);
    setHasUnsavedChanges(true);
  };

  // Handle title change
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setHasUnsavedChanges(true);
  };

  // Handle before unload
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Check user permissions
  const canEdit = () => {
    if (!document) return false;
    
    const collaborator = document.collaborators?.find(
      collab => collab.userId === user.uid
    );
    
    return collaborator?.role === 'owner' || collaborator?.role === 'editor';
  };

  const formatLastSaved = () => {
    if (!lastSaved) return 'Never';
    return formatRelativeTime(lastSaved);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
          <p className="text-slate-400">Loading document...</p>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-red-500/20 flex items-center justify-center">
            <FileText className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Document not found</h2>
          <p className="text-slate-400 mb-6">The document you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-200"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="hidden sm:block w-px h-6 bg-white/10" />
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
                  className="text-lg font-semibold bg-transparent border-none outline-none focus:ring-0 text-white placeholder-slate-500 w-48 sm:w-64 lg:w-96"
                  placeholder="Untitled Document"
                  disabled={!canEdit()}
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Save Status */}
              <div className="hidden sm:flex items-center gap-2 text-sm">
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />
                    <span className="text-slate-400">Saving...</span>
                  </>
                ) : hasUnsavedChanges ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-slate-400">Unsaved changes</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-slate-400">Saved {formatLastSaved()}</span>
                  </>
                )}
              </div>

              {/* Collaborators */}
              <div className="hidden md:block">
                <CollaboratorList collaborators={document.collaborators} />
              </div>

              {/* Share Button */}
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </button>

              {/* Menu */}
              <div className="relative">
                <button 
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl overflow-hidden animate-fade-in">
                    <button
                      onClick={() => setShowShareModal(true)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Share document
                    </button>
                    <button
                      onClick={() => {}}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <Clock className="w-4 h-4" />
                      Version history
                    </button>
                    <button
                      onClick={() => {}}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Export as PDF
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Document Editor Container */}
        <div className={cn(
          'bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden',
          'transition-all duration-300'
        )}>
          {canEdit() ? (
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={content}
              onChange={handleContentChange}
              modules={modules}
              formats={formats}
              placeholder="Start typing your document..."
              className="min-h-[600px]"
            />
          ) : (
            <div className="min-h-[400px] flex flex-col items-center justify-center p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">View Only</h3>
              <p className="text-slate-400 max-w-md">
                You have view-only access to this document. Contact the owner to request edit access.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Share Modal */}
      {showShareModal && (
        <ShareModal
          document={document}
          onClose={() => setShowShareModal(false)}
          onUpdate={(updatedDoc) => setDocument(updatedDoc)}
        />
      )}
    </div>
  );
};

export default DocumentEditor;

