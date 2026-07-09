
  export const focusInput = (e, index, array) => {
    e.preventDefault();
    if (event.keyCode === 13) {
      array.current[index + 1]?.focus();
    }
  };