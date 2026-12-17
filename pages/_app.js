import { useEffect } from 'react';
import { useRouter } from 'next/router';
import '../styles/globals.css';
import { supabase } from '../lib/supabaseClient';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY' && router.pathname !== '/reset-password') {
        router.replace('/reset-password');
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return <Component {...pageProps} />;
}