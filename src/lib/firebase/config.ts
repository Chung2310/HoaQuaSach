// This is a placeholder for your Firebase configuration.
// 1. Go to your Firebase project console: https://console.firebase.google.com/
// 2. In your project settings, find your web app's configuration.
// 3. Copy the firebaseConfig object and paste it here.

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, firestore, storage };

/*
-- Firestore Security Rules Example --

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products and news are publicly readable
    match /(products|news)/{documentId} {
      allow read: if true;
      allow write: if request.auth != null; // Only authenticated users (admins) can write
    }

    // Contact submissions can only be created by anyone, but not read or updated.
    match /contacts/{documentId} {
        allow read, update, delete: if request.auth != null; // Only admins can read/delete
        allow create: if true;
    }
  }
}

-- Firebase Storage Security Rules Example --
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Allow public read access to all files
    match /{allPaths=**} {
      allow read: if true;
    }

    // Only allow authenticated users to write, and limit image size to 5MB
    match /products/{imageId} {
      allow write: if request.auth != null && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
     match /news/{imageId} {
      allow write: if request.auth != null && request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}

*/
