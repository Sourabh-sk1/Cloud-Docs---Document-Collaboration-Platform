import React from 'react';
import { cn, getRandomGradient } from '../../utils/cn';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { MoreVertical, FileText, Trash2, ExternalLink, Users, Globe, Lock } from 'lucide-react';

const DocumentCard = ({ document, onOpen, onDelete, formatDate }) => {
  const [showMenu, setShowMenu] = React.useState(false);
  
  const getRoleColor = (role) => {
    switch (role) {
      case 'owner':
        return 'primary';
      case 'editor':
        return 'info';
      case 'viewer':
        return 'default';
      default:
        return 'default';
    }
  };

  const getDocumentPreview = (content) => {
    if (!content) return 'Empty document';
    
    // Simple text extraction from Quill Delta
    try {
      const delta = typeof content === 'string' ? JSON.parse(content) : content;
      if (delta.ops) {
        const text = delta.ops.map(op => (op.insert || '')).join('');
        return text.length > 80 ? text.substring(0, 80) + '...' : text;
      }
    } catch (e) {
      // Handle plain HTML content
      const text = content.replace(/<[^>]*>/g, '');
      return text.length > 80 ? text.substring(0, 80) + '...' : text || 'Empty document';
    }
    
    return 'Empty document';
  };

  return (
    <div 
      className={cn(
        'group relative',
        'bg-slate-800/40 backdrop-blur-xl',
        'border border-white/10 rounded-2xl',
        'hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/10',
        'transition-all duration-300',
        'cursor-pointer overflow-hidden'
      )}
      onClick={onOpen}
    >
      {/* Gradient overlay on hover */}
      <div className={cn(
        'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100',
        'from-primary-500/5 to-violet-500/5',
        'transition-opacity duration-300'
      )} />

      {/* Content */}
      <div className="p-5 relative z-10">
        {/* Document Header */}
        <div className="flex items-start justify-between mb-3">
          {/* Icon */}
          <div className={cn(
            'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center',
            getRandomGradient()
          )}>
            <FileText className="w-5 h-5 text-white" />
          </div>

          {/* Menu Button */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-200"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div 
                className="absolute right-0 mt-1 w-36 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl overflow-hidden z-20"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => {
                    onOpen();
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open
                </button>
                <button
                  onClick={() => {
                    onDelete();
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-white mb-2 truncate group-hover:text-primary-400 transition-colors">
          {document.title || 'Untitled Document'}
        </h3>

        {/* Preview */}
        <p className="text-sm text-slate-400 mb-4 line-clamp-2 min-h-[2.5rem]">
          {getDocumentPreview(document.content)}
        </p>

        {/* Collaborators */}
        {document.collaborators && document.collaborators.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <div className="flex -space-x-2">
              {document.collaborators.slice(0, 3).map((collab, index) => (
                <Avatar
                  key={collab.userId || index}
                  src={collab.photoURL}
                  name={collab.displayName || collab.email}
                  size="xs"
                  className="ring-2 ring-slate-800"
                />
              ))}
              {document.collaborators.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center ring-2 ring-slate-800">
                  <span className="text-[10px] text-slate-300">
                    +{document.collaborators.length - 3}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Users className="w-3 h-3" />
              {document.collaborators.length}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            {document.isPublic ? (
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
            ) : document.shareSettings?.linkSharing ? (
              <Users className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-slate-500" />
            )}
            <span className="text-xs text-slate-500">
              {formatDate(document.updatedAt)}
            </span>
          </div>
          
          {document.collaborators?.find(c => c.userId === document.ownerId)?.role === 'owner' && (
            <Badge variant="primary" size="sm">
              Owner
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;

