// Readable messages for Firebase Auth and network error codes
const messages = {
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/wrong-password': 'The email or password is incorrect.',
    'auth/user-not-found': 'No account uses this email. Create an account first.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
    'auth/email-already-in-use': 'An account already uses this email. Sign in instead.',
    'auth/weak-password': 'Choose a stronger password.',
    'auth/network-request-failed': 'Couldn’t reach the server. Check your connection and try again.',
    'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
    'auth/cancelled-popup-request': 'Google sign-in was closed before it finished.',
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    ERR_NETWORK: 'Couldn’t reach the server. Check your connection and try again.',
    ERR_BAD_RESPONSE: 'The server had a problem. Try again in a moment.',
};

/** Server message first (e.g. "user is fired"), then a known code, then a generic fallback. */
export const authErrorMessage = (err) => {
    const serverMessage = err?.response?.data?.message;
    if (typeof serverMessage === 'string' && serverMessage) return serverMessage;
    return messages[err?.code] || 'Something went wrong. Try again.';
};
