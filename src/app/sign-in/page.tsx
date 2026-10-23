'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

export default function SignInPage() {
  const { signIn } = useAuth();
  const router = useRouter();
  return (
    <div className="page">
      <div className="wrap">
        <div className="signin">
          <h1>Sign in</h1>
          <p className="lede">One tap with Google and you can create a league, send the invite link, and draft.</p>
          <div className="form">
            <button
              type="button"
              className="gbtn"
              onClick={() => { signIn(); router.push('/leagues'); }}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
                <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.9-6.1C.9 16.4 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z" />
                <path fill="#34A853" d="M24 48c6.5 0 11.900-2.100 15.900-5.800l-7.400-5.700c-2.100 1.400-4.800 2.300-8.500 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z" />
              </svg>
              Continue with Google
            </button>
            <p className="notice">Demo build: this signs you in as a sample user. Real Google sign-in connects through Supabase Auth (see README).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
