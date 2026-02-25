import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { db } from './config';

// Document Operations
export const createDocument = async (documentData) => {
  try {
    const docRef = await addDoc(collection(db, 'documents'), {
      ...documentData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getDocument = async (docId) => {
  try {
    const docRef = doc(db, 'documents', docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Document not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateDocument = async (docId, updateData) => {
  try {
    const docRef = doc(db, 'documents', docId);
    await updateDoc(docRef, {
      ...updateData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteDocument = async (docId) => {
  try {
    await deleteDoc(doc(db, 'documents', docId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserDocuments = async (userId) => {
  try {
    // Simple query without orderBy to avoid index requirement issues
    const q = query(
      collection(db, 'documents'),
      where('ownerId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    const documents = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        // Handle timestamp conversion
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : null
      };
    });
    
    // Sort locally by updatedAt
    documents.sort((a, b) => {
      if (!a.updatedAt) return 1;
      if (!b.updatedAt) return -1;
      return b.updatedAt - a.updatedAt;
    });
    
    return { success: true, data: documents };
  } catch (error) {
    console.error('Error fetching documents:', error);
    return { success: false, error: error.message };
  }
};

// Real-time listener for document
export const subscribeToDocument = (docId, callback) => {
  const docRef = doc(db, 'documents', docId);
  return onSnapshot(docRef, (docSnapshot) => {
    if (docSnapshot.exists()) {
      callback({ id: docSnapshot.id, ...docSnapshot.data() });
    } else {
      callback(null);
    }
  });
};

// User Operations
export const createUserProfile = async (userData) => {
  try {
    const docRef = await addDoc(collection(db, 'users'), {
      ...userData,
      createdAt: serverTimestamp(),
      lastActiveAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateUserProfile = async (userId, updateData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...updateData,
      lastActiveAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Collaboration Operations
export const addCollaborator = async (docId, collaboratorData) => {
  try {
    const docRef = doc(db, 'documents', docId);
    await updateDoc(docRef, {
      collaborators: arrayUnion(collaboratorData),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const removeCollaborator = async (docId, userId) => {
  try {
    const docRef = doc(db, 'documents', docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const collaborators = docSnap.data().collaborators;
      const updatedCollaborators = collaborators.filter(
        collab => collab.userId !== userId
      );
      
      await updateDoc(docRef, {
        collaborators: updatedCollaborators,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    }
    return { success: false, error: 'Document not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Activity Logging
export const logActivity = async (activityData) => {
  try {
    await addDoc(collection(db, 'activityLogs'), {
      ...activityData,
      timestamp: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Version History
export const createVersion = async (versionData) => {
  try {
    await addDoc(collection(db, 'versions'), {
      ...versionData,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getDocumentVersions = async (docId) => {
  try {
    const q = query(
      collection(db, 'versions'),
      where('documentId', '==', docId),
      orderBy('version', 'desc'),
      limit(10)
    );
    
    const querySnapshot = await getDocs(q);
    const versions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: versions };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
