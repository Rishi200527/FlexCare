import { useEffect, useRef, useState } from 'react';
import './GoogleSignIn.css';

const GOOGLE_SCRIPT = 'https://accounts.google.com/gsi/client';

function decodeJwt(token) {
  const payload = token.split('.')[1];
  if (!payload) return null;
  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent(atob(base64).split('').map((char) => (
    `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`
  )).join('')));
}

export default function GoogleSignIn({ onSignedIn }) {
  const buttonRef = useRef(null);
  const [error, setError] = useState('');
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !buttonRef.current) return undefined;

    const renderButton = () => {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          try {
            const profile = decodeJwt(response.credential);
            if (!profile?.email) throw new Error('Google did not return an email address.');
            onSignedIn({ name: profile.name || profile.email, email: profile.email });
            setError('');
          } catch (callbackError) {
            setError('We could not complete Google sign-in. Please try again.');
          }
        },
      });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'pill',
        width: 280,
      });
    };

    const existingScript = document.querySelector(`script[src="${GOOGLE_SCRIPT}"]`);
    if (existingScript) {
      if (window.google) renderButton();
      else existingScript.addEventListener('load', renderButton, { once: true });
      return () => existingScript.removeEventListener('load', renderButton);
    }

    const script = document.createElement('script');
    script.src = GOOGLE_SCRIPT;
    script.async = true;
    script.defer = true;
    script.onload = renderButton;
    script.onerror = () => setError('Google sign-in could not be loaded.');
    document.head.appendChild(script);
    return () => script.remove();
  }, [clientId, onSignedIn]);

  if (!clientId) {
    return <p className="integration-note">Google sign-in will be available after the site owner adds a Google Client ID.</p>;
  }

  return (
    <div className="google-sign-in">
      <div ref={buttonRef} />
      {error && <p className="integration-error" role="alert">{error}</p>}
    </div>
  );
}
