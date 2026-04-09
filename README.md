# Cloud Docs - Document Collaboration Platform

A cloud-based document collaboration system built with React and Firebase. Create, edit, and share documents in real-time with your team.

## Overview

Cloud Docs is a full-featured document collaboration platform that enables teams to work together on documents in real-time. It provides authentication, document management, rich text editing, and sharing capabilities.

## Features

- User Authentication (Email/Password and Google OAuth)
- Document Dashboard (Create, List, Delete, Open documents)
- Rich Text Editor with Quill.js
- Real-time collaboration
- Document sharing with role-based access (Viewer/Editor)
- PDF export functionality
- Activity logging
- Version history

## Technology Stack

- **Frontend**: React 18, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Hosting)
- **Editor**: Quill.js with React-Quill
- **Build Tool**: Vite
- **Icons**: Lucide React

## Prerequisites

- Node.js (version 14 or higher)
- Firebase account

## Installation

```bash
npm install
```

## Firebase Setup

1. Create a project at https://console.firebase.google.com
2. Enable Authentication (Email/Password + Google)
3. Create Firestore database
4. Copy your Firebase configuration
5. Update `src/firebase/config.js` with your credentials

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## CI/CD Pipeline

Automated with GitHub Actions:

- **CI** (`ci.yml`): Runs on push/PR to main/develop - npm ci, npm run build, verifies dist/.
- **CD** (`firebase-hosting-merge.yml`): On merge to main - deploys dist/ to Firebase Hosting.

View status: https://github.com/Sourabh-sk1/Cloud-Docs---Document-Collaboration-Platform/actions

**Setup Firebase secrets:**
1. Firebase Console > Project Settings > Service Accounts > Generate new private key (JSON).
2. Encode JSON: `base64 -i service-account.json`.
3. GitHub Repo > Settings > Secrets > Add `FIREBASE_SERVICE_ACCOUNT_CLOUD_DOCS_COLLABORATION`.
4. Update workflow `projectId` to your Firebase project ID.

## Local Deployment

Deploy to Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login:ci  # Generate token
firebase use your-project-id
firebase deploy
```


## Project Structure

```
src/
├── components/
│   ├── auth/          # Login, Signup, ProtectedRoute
│   ├── dashboard/     # Dashboard, DocumentCard, CreateDocumentModal
│   ├── editor/        # DocumentEditor, ShareModal, ActivityLog, VersionHistory
│   ├── landing/       # Hero, Features
│   └── ui/            # Reusable UI components
├── contexts/          # AuthContext
├── firebase/          # Firebase configuration and services
├── services/          # PDF export service
├── utils/             # Utility functions
└── App.jsx           # Main application component
```

## Database Schema

### Users Collection
```
users/{userId}
{
  uid, email, displayName, photoURL, createdAt, lastActiveAt
}
```

### Documents Collection
```
documents/{docId}
{
  id, title, content, ownerId, createdAt, updatedAt,
  lastUpdatedBy, isPublic, shareSettings, collaborators
}
```

## Security Rules

Firestore security rules are defined in `firestore.rules`. These rules enforce:
- Users can only access their own profile
- Document access is restricted to owners and collaborators
- Role-based permissions for viewing and editing

## License

MIT

