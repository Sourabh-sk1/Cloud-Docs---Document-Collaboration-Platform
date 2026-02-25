import React, { useState, useEffect } from 'react';
import { getDocumentVersions } from '../../firebase/firestore';
import toast from 'react-hot-toast';

const VersionHistory = ({ documentId, onRestoreVersion }) => {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showVersionModal, setShowVersionModal] = useState(false);

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        const result = await getDocumentVersions(documentId);
        if (result.success) {
          setVersions(result.data);
        } else {
          toast.error('Failed to fetch version history');
        }
      } catch (error) {
        toast.error('Error fetching version history');
      } finally {
        setLoading(false);
      }
    };

    if (documentId) {
      fetchVersions();
    }
  }, [documentId]);

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleRestoreVersion = (version) => {
    if (window.confirm(`Are you sure you want to restore to version ${version.version}? This will create a new version with the restored content.`)) {
      onRestoreVersion(version);
      setShowVersionModal(false);
    }
  };

  const getVersionPreview = (content) => {
    if (!content) return 'Empty document';
    
    try {
      const delta = typeof content === 'string' ? JSON.parse(content) : content;
      if (delta.ops) {
        const text = delta.ops.map(op => (op.insert || '')).join('');
        return text.length > 150 ? text.substring(0, 150) + '...' : text;
      }
    } catch (e) {
      return content.length > 150 ? content.substring(0, 150) + '...' : content;
    }
    
    return 'Empty document';
  };

  return (
    <>
      {/* Version History Button */}
      <button
        onClick={() => setShowVersionModal(true)}
        className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Version History
      </button>

      {/* Version History Modal */}
      {showVersionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Version History</h2>
              <button
                onClick={() => setShowVersionModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : versions.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No version history</h3>
                  <p className="mt-1 text-sm text-gray-500">Version history will appear here as you make changes to the document.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {versions.map((version, index) => (
                    <div
                      key={version.id}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-gray-900">
                              Version {version.version}
                            </span>
                            {index === 0 && (
                              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                Current
                              </span>
                            )}
                          </div>
                          
                          <div className="text-sm text-gray-600 mb-2">
                            <div>Created by: {version.createdBy}</div>
                            <div>Date: {formatDate(version.createdAt)}</div>
                            {version.changeDescription && (
                              <div className="mt-1 text-gray-500">
                                {version.changeDescription}
                              </div>
                            )}
                          </div>
                          
                          <div className="bg-gray-50 rounded p-3 text-sm text-gray-700">
                            {getVersionPreview(version.content)}
                          </div>
                        </div>
                        
                        {index > 0 && (
                          <div className="ml-4">
                            <button
                              onClick={() => handleRestoreVersion(version)}
                              className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-300 rounded-md hover:bg-blue-50"
                            >
                              Restore
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VersionHistory;
