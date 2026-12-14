"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "@/lib/api";

type State<T> = { path: string; data?: T; error?: string };

/** Loads data from the API and exposes loading, error and reload states. */
export function useApi<T>(path: string, { auth = true } = {}) {
  const [state, setState] = useState<State<T>>();
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    api<T>(path, { auth }).then(
      (data) => active && setState({ path, data }),
      (error) => active && setState({ path, error: errorMessage(error) }),
    );
    return () => {
      active = false;
    };
  }, [path, auth, version]);

  const current = state?.path === path ? state : undefined;
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    reload: useCallback(() => setVersion((v) => v + 1), []),
  };
}
