// A question typed on the landing page before signing in. It is kept for the
// browser tab only and sent automatically once the chat screen opens.
const KEY = 'archway:pendingPrompt';

export const setPendingPrompt = (text) => sessionStorage.setItem(KEY, text);
export const peekPendingPrompt = () => sessionStorage.getItem(KEY);
export const takePendingPrompt = () => {
  const value = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  return value;
};

/** Turns an axios error into a sentence suitable for the UI. */
export const errorMessage = (err, fallback = 'Something went wrong. Try again.') => {
  if (err?.response?.data?.error) return err.response.data.error;
  if (err?.code === 'ERR_NETWORK') return "Can't reach the server. Check your connection and try again.";
  return fallback;
};
