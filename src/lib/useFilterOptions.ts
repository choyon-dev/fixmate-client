"use client";

import { useEffect, useSyncExternalStore } from "react";
import { api } from "@/lib/api";
import type { ServiceFilterOptions, ServiceModeOption } from "@/lib/serviceQuery";

type FilterOptionsState =
  | { status: "loading"; options: null }
  | { status: "error"; options: null }
  | { status: "ready"; options: ServiceFilterOptions };

const loadingState: FilterOptionsState = { status: "loading", options: null };

let snapshot: FilterOptionsState = loadingState;
let request: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit(next: FilterOptionsState) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (request) return request;
  request = api
    .get<ServiceFilterOptions>("/services/filters")
    .then((options) => emit({ status: "ready", options }))
    .catch(() => {
      request = null;
      emit({ status: "error", options: null });
    });
  return request;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useFilterOptions() {
  const state = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => loadingState
  );

  useEffect(() => {
    if (snapshot.status === "loading") void load();
  }, []);

  return state;
}

export function findServiceMode(options: ServiceFilterOptions | null, value: string): ServiceModeOption | null {
  return options?.serviceModes.find((mode) => mode.value === value) ?? null;
}
