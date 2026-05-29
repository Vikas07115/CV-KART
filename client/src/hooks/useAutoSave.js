import { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';

const STORAGE_KEY = 'cvkart_autosave';

export function useAutoSave() {
  const state = useSelector((s) => ({
    profile: s.profileDetails,
    education: s.educationDetails,
    projects: s.projectDetails,
    experience: s.experienceDetails,
    extra: s.extraDetails,
  }));
  const [status, setStatus] = useState('idle');
  const [lastSaved, setLastSaved] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatus('saving');

    timerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        setLastSaved(new Date());
        setStatus('saved');
      } catch {
        setStatus('error');
      }
    }, 800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state]);

  return { status, lastSaved };
}
