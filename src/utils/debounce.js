export function debounce(callback, timeoutDelay = 500) {
  let timeoutId = null;

  return (...rest) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
}

export default debounce;
