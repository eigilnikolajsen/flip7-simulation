import type { VoidComponent } from "solid-js";
import { createEffect, For } from "solid-js";

import { newSimulation } from "@/scripts/game";
import { globalStore, KEY, setGlobalStore } from "@/scripts/global";

import { Simulation } from "./simulation";

const Manager: VoidComponent = () => {
	createEffect(() => {
		localStorage.setItem(KEY, JSON.stringify(globalStore));
	});

	return (
		<div class="p-2">
			<h1 class="text-2xl font-bold">Flip7 Simulation</h1>

			<button
				type="button"
				onClick={() => {
					setGlobalStore("simulations", globalStore.simulations.length, newSimulation());
				}}
			>
				New simulation
			</button>

			<ul class="divide-y p-2">
				<For each={globalStore.simulations}>
					{(simulation, index) => <Simulation simulation={simulation} index={index} />}
				</For>
			</ul>
		</div>
	);
};

export { Manager };
