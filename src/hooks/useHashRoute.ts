import { useEffect, useState } from "react";

export function useHashRoute(): string {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, ""));

  useEffect(() => {
    function onHashChange() {
      setHash(window.location.hash.replace(/^#/, ""));
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return hash;
}

