import React, { useState, useEffect } from 'react';
import { addCollaborator, removeCollaborator, updateDocument } from '../../firebase/firestore';
import { useAuth } from '../../contexts/AuthContext';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import toast from 'react-hot-toast';
import { Mail, Link2, Copy, Trash2, Users, Globe, Lock, UserPlus } from 'lucide-react';

const ShareModal = ({ document, onClose, onUpdate }) => {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('viewer');
  const [loading, setLoading] = useState(false);
  const [linkSharing, setLinkSharing] = useState(document.shareSettings?.linkSharing || false);
  const [linkRole, setLinkRole] = useState(document.shareSettings?.linkRole || 'viewer');
  const [shareLink, setShareLink] = useState('');

  // Generate share link
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const baseUrl = window.location.origin;
      setShareLink(`${baseUrl}/shared/${document.id}`);
    }
  }, [document.id]);

  // Handle adding collaborator
  const handleAddCollaborator = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    // Check if user is already a collaborator
    const existingCollaborator = document.collaborators?.find(
      collab => collab.email.toLowerCase() === email.toLowerCase()
    );

    if (existingCollaborator) {
      toast.error('User is already a collaborator');
      return;
    }

    setLoading(true);

    try {
      const collaboratorData = {
        userId: email, // Will be updated when user accepts invitation
        email: email.trim(),
        role: role,
        joinedAt: new Date()
      };

      const result = await addCollaborator(document.id, collaboratorData);
      
      if (result.success) {
        toast.success(`Invitation sent to ${email}`);
        setEmail('');
        
        // Update local document state
        const updatedDoc = {
          ...document,
          collaborators: [...(document.collaborators || []), collaboratorData]
        };
        onUpdate(updatedDoc);
      } else {
        toast.error('Failed to add collaborator');
      }
    } catch (error) {
      toast.error('Error adding collaborator');
    } finally {
      setLoading(false);
    }
  };

  // Handle removing collaborator
  const handleRemoveCollaborator = async (userId) => {
    if (!window.confirm('Are you sure you want to remove this collaborator?')) {
      return;
    }

    try {
      const result = await removeCollaborator(document.id, userId);
      
      if (result.success) {
        toast.success('Collaborator removed');
        
        // Update local document state
        const updatedDoc = {
          ...document,
          collaborators: document.collaborators.filter(collab => collab.userId !== userId)
        };
        onUpdate(updatedDoc);
      } else {
        toast.error('Failed to remove collaborator');
      }
    } catch (error) {
      toast.error('Error removing collaborator');
    }
  };

  // Handle link sharing toggle
  const handleLinkSharingToggle = async () => {
    const newLinkSharing = !linkSharing;
    
    try {
      const result = await updateDocument(document.id, {
        shareSettings: {
          linkSharing: newLinkSharing,
          linkRole: linkRole
        }
      });

      if (result.success) {
        setLinkSharing(newLinkSharing);
        
        // Update local document state
        const updatedDoc = {
          ...document,
          shareSettings: {
            linkSharing: newLinkSharing,
            linkRole: linkRole
          }
        };
        onUpdate(updatedDoc);
        
        toast.success(newLinkSharing ? 'Link sharing enabled' : 'Link sharing disabled');
      } else {
        toast.error('Failed to update sharing settings');
      }
    } catch (error) {
      toast.error('Error updating sharing settings');
    }
  };

  // Handle link role change
  const handleLinkRoleChange = async (newRole) => {
    try {
      const result = await updateDocument(document.id, {
        shareSettings: {
          linkSharing: linkSharing,
          linkRole: newRole
        }
      });

      if (result.success) {
        setLinkRole(newRole);
        
        // Update local document state
        const updatedDoc = {
          ...document,
          shareSettings: {
            linkSharing: linkSharing,
            linkRole: newRole
          }
        };
        onUpdate(updatedDoc);
        
        toast.success('Link access updated');
      } else {
        toast.error('Failed to update link access');
      }
    } catch (error) {
      toast.error('Error updating link access');
    }
  };

  // Copy share link to clipboard
  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
    toast.success('Link copied to clipboard');
  };

  // Get role badge variant
  const getRoleBadge = (role) => {
    switch (role) {
      case 'owner':
        return <Badge variant="primary">Owner</Badge>;
      case 'editor':
        return <Badge variant="info">Editor</Badge>;
      default:
        return <Badge variant="default">Viewer</Badge>;
    }
  };

  // Check if current user can manage sharing
  const canManageSharing = () => {
    const userCollaborator = document.collaborators?.find(
      collab => collab.userId === user.uid
    );
    return userCollaborator?.role === 'owner' || userCollaborator?.role === 'editor';
  };

  return (
    <Modal isOpen={true} onClose={onClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Share Document</h2>
            <p className="text-sm text-slate-400">{document.title}</p>
          </div>
        </div>
      </ModalHeader>

      <ModalBody>
        {/* Link Sharing Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {linkSharing ? (
                <Globe className="w-5 h-5 text-emerald-400" />
              ) : (
                <Lock className="w-5 h-5 text-slate-400" />
              )}
              <h3 className="text-sm font-medium text-white">Link Sharing</h3>
            </div>
            <button
              onClick={handleLinkSharingToggle}
              disabled={!canManageSharing()}
              className={`relative inline-flex h-7 w-11 items-center rounded-full transition-colors ${
                linkSharing ? 'bg-primary-500' : 'bg-slate-700'
              } ${!canManageSharing() ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  linkSharing ? 'translate-x-5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <p className="text-sm text-slate-400 mb-4">
            {linkSharing 
              ? 'Anyone with the link can access this document' 
              : 'Only invited collaborators can access this document'
            }
          </p>

          {linkSharing && (
            <div className="space-y-3 p-4 bg-slate-800/50 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <select
                  value={linkRole}
                  onChange={(e) => handleLinkRoleChange(e.target.value)}
                  disabled={!canManageSharing()}
                  className="flex-1 px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
                >
                  <option value="viewer">View only</option>
                  <option value="editor">Can edit</option>
                </select>
                <Button
                  onClick={copyShareLink}
                  variant="primary"
                  size="md"
                  className="gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy Link
                </Button>
              </div>
              <div className="p-3 bg-slate-900/50 rounded-lg">
                <p className="text-xs text-slate-400 break-all font-mono">{shareLink}</p>
              </div>
            </div>
          )}
        </div>

        {/* Add Collaborator Section */}
        {canManageSharing() && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Invite People
            </h3>
            
            <form onSubmit={handleAddCollaborator} className="space-y-3">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    icon={<Mail className="w-5 h-5" />}
                  />
                </div>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white text-sm focus:outline-none focus:border-primary-500"
                >
                  <option value="viewer">Viewer</option>
                  <option value="editor">Editor</option>
                </select>
                <Button
                  type="submit"
                  loading={loading}
                  variant="primary"
                >
                  Add
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Collaborators List */}
        <div>
          <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" />
            People with access
          </h3>
          
          <div className="space-y-2">
            {document.collaborators?.map((collaborator) => (
              <div
                key={collaborator.userId}
                className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    src={collaborator.photoURL}
                    name={collaborator.displayName || collaborator.email}
                    size="md"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">
                      {collaborator.displayName || collaborator.email}
                      {collaborator.userId === user.uid && (
                        <span className="text-slate-400 ml-1">(you)</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-400">{collaborator.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {getRoleBadge(collaborator.role)}
                  
                  {canManageSharing() && collaborator.userId !== user.uid && collaborator.role !== 'owner' && (
                    <button
                      onClick={() => handleRemoveCollaborator(collaborator.userId)}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ModalBody>

      <ModalFooter>
        <Button variant="ghost" onClick={onClose}>
          Done
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ShareModal;

