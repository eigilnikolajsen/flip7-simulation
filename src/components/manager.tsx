import type { VoidComponent } from "solid-js";
import { createEffect, For, Show } from "solid-js";

import { newSimulation } from "@/scripts/game";
import { globalStore, KEY, setGlobalStore } from "@/scripts/global";

import { Icon } from "./icon";
import { Simulation } from "./simulation";

const Manager: VoidComponent = () => {
	createEffect(() => {
		localStorage.setItem(KEY, JSON.stringify(globalStore));
	});

	return (
		<>
			<header
				class="border-b"
				style={{ "border-color": "var(--border)", "background-color": "var(--raised)" }}
			>
				<div class="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-end sm:justify-between">
					<div class="max-w-xl space-y-2">
						<h1
							id="app-heading"
							class="text-lg font-medium tracking-tight sm:text-xl"
							style={{ color: "var(--ink)" }}
						>
							Flip 7 simulation
						</h1>

						<p class="text-sm leading-relaxed text-pretty" style={{ color: "var(--ink-muted)" }}>
							Run batches, tune player strategies, and compare averages without noise.
						</p>
					</div>

					<button
						type="button"
						class="btn btn-primary shrink-0 self-start sm:self-auto"
						onClick={() => {
							setGlobalStore("simulations", globalStore.simulations.length, newSimulation());
						}}
					>
						<Icon icon="add" />

						<span>New simulation</span>
					</button>
				</div>
			</header>

			<div class="mx-auto max-w-5xl px-4 py-5">
				<Show
					when={globalStore.simulations.length > 0}
					fallback={
						<section
							class="rounded-lg border border-dashed px-6 py-12 text-center"
							style={{ "border-color": "var(--border)", "background-color": "var(--surface)" }}
							aria-labelledby="empty-heading"
						>
							<h2 id="empty-heading" class="text-lg font-medium" style={{ color: "var(--ink)" }}>
								No simulations yet
							</h2>

							<p
								class="mx-auto mt-2 max-w-md text-sm text-pretty"
								style={{ color: "var(--ink-muted)" }}
							>
								Add a simulation to configure players and repetitions, then run to see aggregate
								scores and rounds.
							</p>

							<button
								type="button"
								class="btn btn-primary mt-6"
								onClick={() => {
									setGlobalStore("simulations", globalStore.simulations.length, newSimulation());
								}}
							>
								<Icon icon="add" />

								<span>Start with one simulation</span>
							</button>
						</section>
					}
				>
					<ul class="flex flex-col gap-4">
						<For each={globalStore.simulations}>
							{(simulation, index) => <Simulation simulation={simulation} index={index} />}
						</For>
					</ul>
				</Show>
			</div>
		</>
	);
};

export { Manager };
