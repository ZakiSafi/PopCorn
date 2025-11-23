import { useState, useEffect } from "react";
export function useLocalStorageState(Key, initialValue) {
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(Key);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });

  // effect to sync watched movies with local storage
  useEffect(() => {
    localStorage.setItem(Key, JSON.stringify(value));
  }, [value, Key]);

  return [value, setValue];
}
