import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getUserDocuments, createDocument, deleteDocument } from '../../firebase/firestore';
import DocumentCard from './DocumentCard';
import CreateDocumentModal from './CreateDocumentModal';
import Navbar from '../ui/Navbar';
import { Card } from '../ui/Card';
import toast from 'react-hot-toast';
import { Plus, FileText, Search, Clock, Users, Sparkles } from 'lucide-react';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  // Fetch user documents
  const fetchDocuments = async () => {
    try {
      const result = await getUserDocuments(user.uid);
      if (result.success) {
        setDocuments(result.data);
      } else {
        toast.error('Failed to fetch documents');
      }
    } catch (error) {
      toast.error('Error fetching documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDocuments();
    }
  }, [user]);

  // Handle document creation
  const handleCreateDocument = async (title) => {
    try {
      const documentData = {
        title,
        content: '',
        ownerId: user.uid,
        isPublic: false,
        shareSettings: {
          linkSharing: false,
          linkRole: 'viewer'
        },
        collaborators: [
          {
            userId: user.uid,
            email: user.email,
            role: 'owner',
            joinedAt: new Date()
          }
        ]
      };

      const result = await createDocument(documentData);
      
      if (result.success) {
        toast.success('Document created successfully!');
        setShowCreateModal(false);
        fetchDocuments();
        navigate(`/editor/${result.id}`);
      } else {
        toast.error('Failed to create document');
      }
    } catch (error) {
      toast.error('Error creating document');
    }
  };

  // Handle document deletion
  const handleDeleteDocument = async (docId) => {
    if (!window.confirm('Are you sure you want to delete this document?')) {
      return;
    }

    try {
      const result = await deleteDocument(docId);
      
      if (result.success) {
        toast.success('Document deleted successfully!');
        fetchDocuments();
      } else {
        toast.error('Failed to delete document');
      }
    } catch (error) {
      toast.error('Error deleting document');
    }
  };

  // Filter documents based on search
  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
          <p className="text-slate-400">Loading your documents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navbar */}
      <Navbar onCreateDocument={() => setShowCreateModal(true)} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <Card className="mb-8 bg-gradient-to-r from-indigo-500/20 via-primary-500/10 to-violet-500/20 border-primary-500/20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                Welcome back, {user?.displayName?.split(' ')[0] || 'there'}! 👋
              </h1>
              <p className="text-slate-400">
                You have {documents.length} document{documents.length !== 1 ? 's' : ''}. Let's create something amazing today.
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              New Document
            </button>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-800/40 border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{documents.length}</p>
                <p className="text-sm text-slate-400">Total Documents</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-800/40 border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {documents.reduce((acc, doc) => acc + (doc.collaborators?.length || 0), 0)}
                </p>
                <p className="text-sm text-slate-400">Collaborators</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-800/40 border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {documents.filter(d => {
                    if (!d.updatedAt) return false;
                    const date = d.updatedAt.toDate ? d.updatedAt.toDate() : new Date(d.updatedAt);
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return date > weekAgo;
                  }).length}
                </p>
                <p className="text-sm text-slate-400">This Week</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-800/50 backdrop-blur-sm text-white placeholder-slate-500 rounded-xl border border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 outline-none"
            />
          </div>
        </div>

        {/* Documents Grid */}
        {filteredDocuments.length === 0 ? (
          <Card className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
              <FileText className="w-10 h-10 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {searchTerm ? 'No documents found' : 'No documents yet'}
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              {searchTerm 
                ? 'Try adjusting your search terms or create a new document.'
                : 'Get started by creating your first document and invite your team to collaborate.'
              }
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Sparkles className="w-5 h-5" />
                Create Your First Document
              </button>
            )}
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDocuments.map((doc, index) => (
              <div 
                key={doc.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <DocumentCard
                  document={doc}
                  onOpen={() => navigate(`/editor/${doc.id}`)}
                  onDelete={() => handleDeleteDocument(doc.id)}
                  formatDate={formatDate}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create Document Modal */}
      {showCreateModal && (
        <CreateDocumentModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateDocument}
        />
      )}
    </div>
  );
};

export default Dashboard;

