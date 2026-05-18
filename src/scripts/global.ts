import { createStore } from "solid-js/store";
import * as v from "valibot";

import type { GlobalStore } from "./schemas";
import { globalStoreSchema } from "./schemas";

const KEY = "flip7-simulation-store";

const defaultGlobalStore: GlobalStore = { currentSimulationId: null, simulations: [] };

const getGlobalStore = (): GlobalStore => {
	const store = globalThis.localStorage.getItem(KEY);
	if (store) {
		const result = v.safeParse(globalStoreSchema, JSON.parse(store));
		if (result.success) {
			return result.output;
		}
	}

	return defaultGlobalStore;
};

const [globalStore, setGlobalStore] = createStore(getGlobalStore());

export { globalStore, KEY, setGlobalStore };
