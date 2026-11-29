require('react-native-gesture-handler/jestSetup');

// The React Native Jest environment does not provide a browser-like
// window.dispatchEvent, but react-test-renderer calls it when reporting
// an async error after a test has finished.
if (typeof window !== 'undefined' && typeof window.dispatchEvent !== 'function') {
  window.dispatchEvent = () => true;
}
