/** Maps Firebase Auth error codes to user-friendly messages */
export function getFirebaseAuthErrorMessage(error) {
  const code = error?.code || '';

  const messages = {
    'auth/configuration-not-found':
      'Google Sign-In is not enabled for this Firebase project. In Firebase Console → Authentication → Sign-in method, enable Google and Email/Password.',
    'auth/operation-not-allowed':
      'This sign-in method is disabled. Enable it in Firebase Console → Authentication → Sign-in method.',
    'auth/popup-closed-by-user': 'Sign-in was cancelled.',
    'auth/cancelled-popup-request': 'Sign-in was cancelled.',
    'auth/popup-blocked': 'Pop-up was blocked. Allow pop-ups for this site and try again.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/invalid-login-credentials': 'Invalid email or password.',
  };

  return messages[code] || error?.message || 'Authentication failed. Please try again.';
}

/** Extracts message from axios API errors */
export function getApiErrorMessage(error, fallback = 'Request failed. Please try again.') {
  return error?.response?.data?.message || error?.message || fallback;
}
