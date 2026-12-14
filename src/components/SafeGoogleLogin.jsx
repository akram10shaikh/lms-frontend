import React from 'react';
import { GoogleLogin } from '@react-oauth/google';

export const hasGoogleClientId = () =>
  Boolean(
    (
      import.meta.env.VITE_GOOGLE_CLIENT_ID ||
      import.meta.env.REACT_APP_GOOGLE_CLIENT_ID ||
      ''
    ).trim()
  );

const SafeGoogleLogin = (props) => {
  if (!hasGoogleClientId()) {
    return (
      <button
        type="button"
        disabled
        className="w-full py-2.5 px-4 rounded-lg border border-gray-300 bg-gray-100 text-gray-500 text-sm font-medium cursor-not-allowed"
      >
        Google Sign-In not configured
      </button>
    );
  }

  return <GoogleLogin {...props} />;
};

export default SafeGoogleLogin;
