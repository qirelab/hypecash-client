import { initializeApp, getApp, getApps } from 'firebase/app';
import { GoogleAuthProvider, FacebookAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp({
  apiKey: process.env.NEXT_PUBLIC_VITE_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_VITE_FIREBASE_AUTH_DOMAIN,
});

export const auth = getAuth(firebaseApp);
export const googleAuthProvider = new GoogleAuthProvider();
export const facebookAuthProvider = new FacebookAuthProvider();

export function signInWithGoogle(): ReturnType<typeof signInWithPopup> {
  return signInWithPopup(auth, googleAuthProvider);
}

export function signInWithFacebook(): ReturnType<typeof signInWithPopup> {
  return signInWithPopup(auth, facebookAuthProvider);
}
