import React, { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import toast from 'react-hot-toast';
import { FileText, Sparkles } from 'lucide-react';

const CreateDocumentModal = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Please enter a document title');
      return;
    }

    setLoading(true);

    try {
      await onCreate(title.trim());
    } catch (error) {
      toast.error('Failed to create document');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickCreate = (templateTitle) => {
    setTitle(templateTitle);
  };

  const templates = [
    { title: 'Meeting Notes', icon: '📝' },
    { title: 'Project Proposal', icon: '💼' },
    { title: 'Technical Spec', icon: '⚙️' },
    { title: 'Team Update', icon: '👥' },
  ];

  return (
    <Modal isOpen={true} onClose={onClose} size="md">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Create Document</h2>
            <p className="text-sm text-slate-400">Start a new document from scratch or use a template</p>
          </div>
        </div>
      </ModalHeader>

      <ModalBody>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Document Title"
            type="text"
            placeholder="Enter document title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />

          {/* Quick Templates */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Or start with a template
            </label>
            <div className="grid grid-cols-2 gap-2">
              {templates.map((template) => (
                <button
                  key={template.title}
                  type="button"
                  onClick={() => handleQuickCreate(template.title)}
                  className="flex items-center gap-3 p-3 bg-slate-800/50 hover:bg-slate-800 border border-white/10 hover:border-primary-500/30 rounded-xl transition-all duration-200 text-left"
                >
                  <span className="text-2xl">{template.icon}</span>
                  <span className="text-sm text-white">{template.title}</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </ModalBody>

      <ModalFooter>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          loading={loading}
          className="gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Create Document
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CreateDocumentModal;

