import React from 'react';

const CollaboratorList = ({ collaborators }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case 'owner':
        return 'bg-purple-100 text-purple-800';
      case 'editor':
        return 'bg-blue-100 text-blue-800';
      case 'viewer':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getInitials = (displayName, email) => {
    if (displayName) {
      return displayName
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .substring(0, 2);
    }
    return email.charAt(0).toUpperCase();
  };

  const getAvatarColor = (email) => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    
    let hash = 0;
    for (let i = 0; i < email.length; i++) {
      hash = email.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    return colors[Math.abs(hash) % colors.length];
  };

  if (!collaborators || collaborators.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {collaborators.slice(0, 4).map((collaborator) => (
          <div
            key={collaborator.userId}
            className="relative group"
          >
            <div
              className={`h-8 w-8 rounded-full ${getAvatarColor(collaborator.email)} flex items-center justify-center text-white text-sm font-medium border-2 border-white cursor-pointer hover:z-10 transition-all duration-200`}
              title={`${collaborator.displayName || collaborator.email} (${collaborator.role})`}
            >
              {getInitials(collaborator.displayName, collaborator.email)}
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
              <div className="font-medium">{collaborator.displayName || collaborator.email}</div>
              <div className="text-gray-300 capitalize">{collaborator.role}</div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                <div className="border-4 border-transparent border-t-gray-900"></div>
              </div>
            </div>
          </div>
        ))}
        
        {collaborators.length > 4 && (
          <div
            className="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center text-white text-sm font-medium border-2 border-white cursor-pointer hover:bg-gray-500 transition-colors duration-200"
            title={`${collaborators.length - 4} more collaborators`}
          >
            +{collaborators.length - 4}
          </div>
        )}
      </div>
      
      {collaborators.length > 1 && (
        <span className="ml-3 text-sm text-gray-500">
          {collaborators.length} collaborators
        </span>
      )}
    </div>
  );
};

export default CollaboratorList;
