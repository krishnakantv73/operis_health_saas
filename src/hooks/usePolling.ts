import { useEffect } from "react";

const usePolling = (callback: () => void, interval: number) => {
  useEffect(() => {
    const id = setInterval(callback, interval);
    return () => clearInterval(id);
  }, [callback, interval]);
};

export default usePolling;