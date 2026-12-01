"use client";

import { useEffect } from "react";

export default function OpenDetailsOnHash() {
  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return null;
}
