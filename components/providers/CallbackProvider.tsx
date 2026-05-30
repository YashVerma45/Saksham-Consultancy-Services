"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface CallbackContextValue {
  isOpen: boolean;
  openCallback: () => void;
  closeCallback: () => void;
}

const CallbackContext = createContext<CallbackContextValue | null>(null);

export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCallback = useCallback(() => setIsOpen(true), []);
  const closeCallback = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openCallback, closeCallback }),
    [isOpen, openCallback, closeCallback]
  );

  return (
    <CallbackContext.Provider value={value}>{children}</CallbackContext.Provider>
  );
}

export function useCallbackPopup() {
  const ctx = useContext(CallbackContext);
  if (!ctx) {
    throw new Error("useCallbackPopup must be used within CallbackProvider");
  }
  return ctx;
}
