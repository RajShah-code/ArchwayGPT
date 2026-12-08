import { create } from 'zustand';

// The API is hosted on a free Render instance that sleeps when idle, so the
// first request after a quiet spell can take up to a minute. While that first
// request is slow, `waking` is true and the app explains the wait.
const useServerStatus = create(() => ({ waking: false }));

const SLOW_MS = 5000;
let awake = false;
let inFlight = 0;
let timer = null;

export function requestStarted() {
  if (awake) return;
  inFlight += 1;
  if (!timer) {
    timer = setTimeout(() => useServerStatus.setState({ waking: true }), SLOW_MS);
  }
}

/** `gotResponse` is true for any HTTP response, errors included. */
export function requestFinished(gotResponse) {
  if (awake) return;
  inFlight = Math.max(0, inFlight - 1);
  if (gotResponse) awake = true;
  if (awake || inFlight === 0) {
    clearTimeout(timer);
    timer = null;
    useServerStatus.setState({ waking: false });
  }
}

export default useServerStatus;
