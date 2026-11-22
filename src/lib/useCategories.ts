"use client";

import { useEffect, useSyncExternalStore } from "react";
import { api } from "@/lib/api";

export interface ServiceCategory {
  value: string;
  slug: string;
  description: string;
  label: string;
  icon: string;
  serviceCount: number;
  startingPrice: number | null;
}

export type CategoriesState =
  | { status: "loading"; categories: [] }
  | { status: "error"; categories: [] }
  | { status: "ready"; categories: ServiceCategory[] };

const loadingState: CategoriesState = { status: "loading", categories: [] };

let snapshot: CategoriesState = loadingState;
let request: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit(next: CategoriesState) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (request) return request;
  request = api
    .get<{ categories?: ServiceCategory[] }>("/services/categories")
    .then((res) => emit({ status: "ready", categories: res.categories ?? [] }))
    .catch(() => {
      request = null;
      emit({ status: "error", categories: [] });
    });
  return request;
}

function retry() {
  request = null;
  emit(loadingState);
  void load();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCategories() {
  const state = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => loadingState
  );

  useEffect(() => {
    if (snapshot.status === "loading") void load();
  }, []);

  return { ...state, retry };
}

export function findCategory(categories: ServiceCategory[], value: string) {
  return categories.find((category) => category.value === value);
}
