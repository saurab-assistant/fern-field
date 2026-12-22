import type { Store } from "./types";
import { fernField } from "../data/stores/fern-field";
export const stores: Store[] = [fernField];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);
