
'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  doc,
  DocumentReference,
  onSnapshot,
  DocumentData,
  Firestore,
} from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useDoc<T = DocumentData>(path: string | null) {
  const db = useFirestore();
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const docRef = useMemo(() => {
    if (!path) return null;
    return doc(db, path) as DocumentReference<T>;
  }, [db, path]);

  useEffect(() => {
    if (!docRef) {
      setIsLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        setData(snapshot.exists() ? snapshot.data() : null);
        setIsLoading(false);
      },
      (err) => {
        console.error('Error fetching document:', err);
        setError(err);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [docRef]);

  return { data, isLoading, error };
}
