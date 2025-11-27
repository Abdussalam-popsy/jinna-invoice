import { useState, useCallback, useRef } from "react";

export function useToast(duration = 2000) {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("Saved automatically");
  const timeoutRef = useRef(null);

  const showToast = useCallback(
    (msg = "Saved automatically") => {
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setMessage(msg);
      setShow(true);

      timeoutRef.current = setTimeout(() => {
        setShow(false);
      }, duration);
    },
    [duration]
  );

  const hideToast = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setShow(false);
  }, []);

  return { show, message, showToast, hideToast };
}
