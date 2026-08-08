import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword as fbSignIn,
  createUserWithEmailAndPassword as fbCreateUser,
  signOut as fbSignOut,
  onAuthStateChanged as fbOnAuthStateChanged,
  signInWithPopup as fbSignInWithPopup,
  GoogleAuthProvider as fbGoogleAuthProvider
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isConfigValid = firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId;

let firebaseApp = null;
let realAuth = null;

if (isConfigValid) {
  try {
    firebaseApp = initializeApp(firebaseConfig);
    realAuth = getAuth(firebaseApp);
    console.log('Firebase initialized successfully.');
  } catch (err) {
    console.error('Error initializing Firebase, falling back to mock mode:', err);
  }
} else {
  console.log('Firebase configuration missing. Running in simulated (mock) Auth mode.');
}

// Simulated Firebase Auth implementation
const mockAuthState = {
  user: JSON.parse(localStorage.getItem('wizfair_user')) || null,
  listeners: new Set(),
  notify() {
    this.listeners.forEach(cb => cb(this.user));
  }
};

const mockAuthInstance = {
  get currentUser() {
    return mockAuthState.user;
  }
};

const mockSignIn = async (auth, email, password) => {
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const user = {
    uid: 'mock-user-123',
    email,
    displayName: email.split('@')[0],
    isAnonymous: false
  };
  mockAuthState.user = user;
  localStorage.setItem('wizfair_user', JSON.stringify(user));
  mockAuthState.notify();
  return { user };
};

const mockCreateUser = async (auth, email, password) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const user = {
    uid: `mock-user-${Math.random().toString(36).substr(2, 9)}`,
    email,
    displayName: email.split('@')[0],
    isAnonymous: false
  };
  mockAuthState.user = user;
  localStorage.setItem('wizfair_user', JSON.stringify(user));
  mockAuthState.notify();
  return { user };
};

const mockSignOut = async (auth) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  mockAuthState.user = null;
  localStorage.removeItem('wizfair_user');
  mockAuthState.notify();
};

const mockSignInWithGoogle = async (auth) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const user = {
    uid: 'mock-google-user-123',
    email: 'google-user@example.com',
    displayName: 'Google User',
    isAnonymous: false,
    photoURL: 'https://lh3.googleusercontent.com/a/default-user'
  };
  mockAuthState.user = user;
  localStorage.setItem('wizfair_user', JSON.stringify(user));
  mockAuthState.notify();
  return { user };
};

const fbSignInWithGoogle = async (auth) => {
  const provider = new fbGoogleAuthProvider();
  return fbSignInWithPopup(auth, provider);
};

const mockOnAuthStateChanged = (auth, callback) => {
  mockAuthState.listeners.add(callback);
  // Call immediately with current state
  callback(mockAuthState.user);
  return () => {
    mockAuthState.listeners.delete(callback);
  };
};

export const auth = realAuth || mockAuthInstance;
export const isMock = !realAuth;

export const signInWithEmailAndPassword = realAuth ? fbSignIn : mockSignIn;
export const createUserWithEmailAndPassword = realAuth ? fbCreateUser : mockCreateUser;
export const signOut = realAuth ? fbSignOut : mockSignOut;
export const onAuthStateChanged = realAuth ? fbOnAuthStateChanged : mockOnAuthStateChanged;
export const signInWithGoogle = realAuth ? fbSignInWithGoogle : mockSignInWithGoogle;
