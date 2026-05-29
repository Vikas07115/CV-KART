import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const trim = (value) => (typeof value === 'string' ? value.trim() : '');

const firebaseConfig = {
  apiKey: trim(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: trim(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: trim(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: trim(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: trim(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: trim(import.meta.env.VITE_FIREBASE_APP_ID),
  measurementId: trim(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID),
};

const REQUIRED_KEYS = ['apiKey', 'authDomain', 'projectId', 'appId'];
const missingKeys = REQUIRED_KEYS.filter((key) => !firebaseConfig[key]);

let app = null;
let auth = null;
let analytics = null;
let googleProvider = null;

if (missingKeys.length > 0) {
  console.error(
    `[Firebase] Missing configuration: ${missingKeys.join(', ')}. ` +
      'Set VITE_FIREBASE_* in the project root .env and restart the Vite dev server.'
  );
} else {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    if (typeof window !== 'undefined') {
      isSupported()
        .then((supported) => {
          if (supported && app) {
            analytics = getAnalytics(app);
          }
        })
        .catch((err) => {
          console.warn('[Firebase] Analytics not available:', err?.message ?? err);
        });
    }
  } catch (error) {
    console.error('[Firebase] Initialization failed:', error);
  }
}

export const isFirebaseConfigured = Boolean(app && auth);

export { app, auth, analytics, googleProvider };
