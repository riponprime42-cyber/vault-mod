
'use client';

import { useState, useEffect, useMemo } from 'react';
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth as useFirebaseAuth, useFirestore, useUser } from '@/firebase';

export type AuthUser = {
  uid: string;
  email: string | null;
  isAdmin: boolean;
  status: 'active' | 'blocked' | 'banned';
};

const ADMIN_EMAIL = 'riponprime42@gmail.com';

export function useAuth() {
  const auth = useFirebaseAuth();
  const db = useFirestore();
  const { user: firebaseUser, isLoading: userLoading } = useUser();
  const [profile, setProfile] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function syncProfile() {
      if (firebaseUser) {
        const docRef = doc(db, 'users', firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfile({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            isAdmin: data.isAdmin || firebaseUser.email === ADMIN_EMAIL,
            status: data.status || 'active'
          });
        } else {
          // Create new profile if it doesn't exist
          const newProfile: Partial<AuthUser> = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            isAdmin: firebaseUser.email === ADMIN_EMAIL,
            status: 'active'
          };
          await setDoc(docRef, {
            ...newProfile,
            lastSeen: serverTimestamp()
          }, { merge: true });
          
          setProfile({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            isAdmin: firebaseUser.email === ADMIN_EMAIL,
            status: 'active'
          });
        }
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    }

    if (!userLoading) {
      syncProfile();
    }
  }, [firebaseUser, userLoading, db]);

  const login = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const loginGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  return { 
    user: profile, 
    login, 
    loginGoogle, 
    logout, 
    isLoading: isLoading || userLoading, 
    isAdmin: profile?.isAdmin 
  };
}
