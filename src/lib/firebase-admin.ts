'use server';
import admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// This is a server-only file.
try {
  if (!admin.apps.length) {
    const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (!serviceAccountString) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set.');
    }
    const serviceAccount = JSON.parse(serviceAccountString);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: 'mediresults.firebasestorage.app'
    });
  }
} catch (error) {
  console.error('Firebase Admin initialization error:', error);
  // We don't want to throw here, as it might break parts of the app
  // that don't depend on admin features. Instead, functions using `auth` or `db`
  // will fail individually.
}


const db = getFirestore();
const auth = getAuth();

export { admin, db, auth };
