"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ActiveVideoContextValue = {
  activeId: string | null;
  register: (id: string, element: HTMLVideoElement) => void;
  unregister: (id: string) => void;
  requestPlay: (id: string) => Promise<void>;
  pauseAll: () => void;
};

const ActiveVideoContext = createContext<ActiveVideoContextValue | null>(null);

export function ActiveVideoProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const registryRef = useRef<Map<string, HTMLVideoElement>>(new Map());

  const pauseAll = useCallback(() => {
    for (const video of registryRef.current.values()) {
      video.pause();
    }
    setActiveId(null);
  }, []);

  const register = useCallback((id: string, element: HTMLVideoElement) => {
    registryRef.current.set(id, element);
  }, []);

  const unregister = useCallback((id: string) => {
    registryRef.current.delete(id);
    setActiveId((current) => (current === id ? null : current));
  }, []);

  const requestPlay = useCallback(async (id: string) => {
    pauseAll();
    const video = registryRef.current.get(id);
    if (!video) {
      return;
    }

    setActiveId(id);
    try {
      await video.play();
    } catch {
      video.pause();
      setActiveId(null);
    }
  }, [pauseAll]);

  const value = useMemo(
    () => ({
      activeId,
      register,
      unregister,
      requestPlay,
      pauseAll,
    }),
    [activeId, register, unregister, requestPlay, pauseAll],
  );

  return (
    <ActiveVideoContext.Provider value={value}>
      {children}
    </ActiveVideoContext.Provider>
  );
}

export function useActiveVideo() {
  const context = useContext(ActiveVideoContext);
  if (!context) {
    throw new Error("useActiveVideo must be used within ActiveVideoProvider");
  }
  return context;
}
