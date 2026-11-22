"use client";

import { useCallback, useEffect, useEffectEvent, useState } from "react";

export function useRemoteLoad(inputs: readonly unknown[], load: (isCurrent: () => boolean) => Promise<void>) {
  const [reloadCount, setReloadCount] = useState(0);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const requestKey = JSON.stringify([...inputs, reloadCount]);
  const runLoad = useEffectEvent(load);

  useEffect(() => {
    let current = true;
    runLoad(() => current).finally(() => {
      if (current) setLoadedKey(requestKey);
    });
    return () => {
      current = false;
    };
  }, [requestKey]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return { isLoading: loadedKey !== requestKey, reload };
}
