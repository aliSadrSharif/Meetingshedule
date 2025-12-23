import * as React from "react";

function subscribeToMediaQuery(mq: MediaQueryList, onChange: () => void) {
  const handler = () => onChange();

  if ("addEventListener" in mq) {
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }

  const legacyMq = mq as unknown as {
    addListener: (cb: () => void) => void;
    removeListener: (cb: () => void) => void;
    matches: boolean;
  };

  legacyMq.addListener(handler);
  return () => legacyMq.removeListener(handler);
}

export function useMediaQuery(query: string) {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);
      return subscribeToMediaQuery(mq, onStoreChange);
    },
    () => {
      if (typeof window === "undefined") return false;
      return window.matchMedia(query).matches;
    },
    () => false
  );
}

export function useIsBelowSm() {
  return useMediaQuery("(max-width: 639.98px)");
}
