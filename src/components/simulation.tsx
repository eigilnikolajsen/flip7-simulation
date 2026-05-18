import type { Accessor, VoidComponent } from "solid-js";
import { createEffect, createSignal, For, Show } from "solid-js";

import { globalStore, setGlobalStore } from "@/scripts/global";
import { newPlayer } from "@/scripts/player";
import type { Simulation as SimulationType } from "@/scripts/schemas";
import type { SimulationResult } from "@/scripts/simulation";
import { Simulation as SimulationClass } from "@/scripts/simulation";

import { Icon } from "./icon";
import { Player } from "./player";

interface Props {
	simulation: SimulationType;
	index: Accessor<number>;
}

const Simulation: VoidComponent<Props> = (props) => {
	const [results, setResults] = createSignal<SimulationResult | null>(null);
	const [runError, setRunError] = createSignal<string | null>(null);
	const [isRunning, setIsRunning] = createSignal(false);

	const canRun = (): boolean => props.simulation.players.length > 0;

	const openSimulation = (): void => {
		setGlobalStore("currentSimulationId", props.simulation.id);
	};

	const removeSimulation = (): void => {
		setGlobalStore(
			"simulations",
			globalStore.simulations.filter((s) => s.id !== props.simulation.id),
		);
	};

	const repetitionsHintId = `repetitions-hint-${props.simulation.id}`;

	const runSimulation = (): void => {
		setRunError(null);
		setResults(null);

		if (!canRun()) {
			setRunError("Add at least one player before running.");

			return;
		}

		setIsRunning(true);

		queueMicrotask(() => {
			try {
				const simulation = new SimulationClass(
					props.simulation.players,
					props.simulation.repetitions,
				);

				setResults(simulation.run());
			} catch (error: unknown) {
				const message =
					error instanceof Error ? error.message : "Something went wrong while running.";
				setRunError(message);
			} finally {
				setIsRunning(false);
			}
		});
	};

	createEffect(() => {
		console.log(props.simulation.id);
	});

	return (
		<li>
			<Show
				keyed
				when={globalStore.currentSimulationId === props.simulation.id}
				fallback={
					<div
						class="relative flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
						style={{ "border-color": "var(--border)", "background-color": "var(--raised)" }}
					>
						<div class="min-w-0 space-y-1">
							<p class="text-sm font-medium" style={{ color: "var(--ink)" }}>
								Simulation {props.index() + 1}
							</p>

							<p class="text-sm" style={{ color: "var(--ink-muted)" }}>
								{props.simulation.players.length} players ·{" "}
								{props.simulation.repetitions.toLocaleString()} repetitions
							</p>
						</div>

						<div class="flex flex-wrap gap-2">
							<button
								type="button"
								class="btn"
								aria-label={`Open simulation ${props.index() + 1}`}
								onClick={openSimulation}
							>
								<span>Open</span>

								<Icon icon="chevron_right" class="opacity-80" />
							</button>

							<button
								type="button"
								class="btn btn-danger"
								aria-label={`Remove simulation ${props.index() + 1}`}
								onClick={removeSimulation}
							>
								<Icon icon="delete" />

								<span>Remove</span>
							</button>
						</div>
					</div>
				}
			>
				<div
					class="rounded-lg border p-5 sm:p-6"
					style={{
						"border-color": "color-mix(in oklch, var(--accent) 18%, var(--border))",
						"background-color": "var(--raised)",
					}}
				>
					<div class="flex flex-col gap-4 pb-4 sm:flex-row sm:items-start sm:justify-between">
						<div class="min-w-0 space-y-1">
							<h2 class="text-lg font-medium tracking-tight" style={{ color: "var(--ink)" }}>
								Simulation {props.index() + 1}
							</h2>
						</div>

						<div class="flex flex-wrap gap-2">
							<button
								type="button"
								class="btn"
								aria-label={`Leave simulation ${props.index() + 1} workspace`}
								onClick={() => {
									setGlobalStore("currentSimulationId", null);
								}}
							>
								<span>Close</span>
							</button>

							<button type="button" class="btn btn-danger" onClick={removeSimulation}>
								<Icon icon="delete" />
							</button>
						</div>
					</div>

					<div class="mt-5">
						<p class="field-label mb-2">Players</p>

						<div
							class="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2"
							style={{ "scroll-snap-type": "x proximity" }}
						>
							<For each={props.simulation.players}>
								{(player, index) => (
									<div style={{ "scroll-snap-align": "start" }}>
										<Player player={player} simulation={props.simulation} index={index} />
									</div>
								)}
							</For>
						</div>

						<Show when={props.simulation.players.length === 0}>
							<p class="mt-3 text-sm" style={{ color: "var(--ink-muted)" }}>
								No players yet. Use "Add player" to start configuring this run.
							</p>
						</Show>
					</div>

					<div class="mt-6 flex flex-col gap-4 pt-5 lg:flex-row lg:items-end lg:gap-8">
						<div class="w-full max-w-xs space-y-2">
							<label class="block space-y-2" for={`repetitions-${props.simulation.id}`}>
								<span class="field-label">Repetitions</span>

								<input
									id={`repetitions-${props.simulation.id}`}
									class="input"
									type="number"
									value={props.simulation.repetitions}
									min={1}
									max={10_000}
									step={100}
									aria-describedby={repetitionsHintId}
									onInput={(event) => {
										setGlobalStore(
											"simulations",
											(simulation) => simulation.id === props.simulation.id,
											"repetitions",
											Number(event.currentTarget.value),
										);
									}}
								/>
							</label>

							<p
								id={repetitionsHintId}
								class="text-xs leading-relaxed"
								style={{ color: "var(--ink-faint)" }}
							>
								Between 1 and 10,000. Larger batches take longer to finish.
							</p>
						</div>

						<div class="flex flex-1 flex-wrap items-center gap-3">
							<button
								type="button"
								class="btn btn-primary"
								disabled={!canRun() || isRunning()}
								aria-busy={isRunning()}
								onClick={runSimulation}
							>
								<Icon icon="play_arrow" />

								<span>{isRunning() ? "Running…" : "Run simulation"}</span>
							</button>

							<button
								type="button"
								class="btn"
								disabled={isRunning()}
								onClick={() => {
									setGlobalStore(
										"simulations",
										(simulation) => simulation.id === props.simulation.id,
										"players",
										props.simulation.players.length,
										newPlayer(props.simulation.players.length),
									);
								}}
							>
								<Icon icon="add" />

								<span>Add player</span>
							</button>
						</div>
					</div>

					<Show when={runError()}>
						{(message) => (
							<div
								class="mt-5 rounded-lg border px-4 py-3 text-sm"
								style={{
									"border-color": "color-mix(in oklch, var(--danger) 28%, var(--border))",
									"background-color": "var(--danger-surface)",
									color: "var(--danger)",
								}}
								role="alert"
							>
								{message()}
							</div>
						)}
					</Show>

					<Show when={results()}>
						{(r) => (
							<section
								class="mt-6 rounded-lg border px-4 py-5 sm:px-5"
								style={{ "border-color": "var(--border)", "background-color": "var(--surface)" }}
								aria-labelledby={`results-${props.simulation.id}`}
							>
								<div class="flex items-center gap-2">
									<span class="inline-flex" style={{ color: "var(--ink-faint)" }}>
										<Icon icon="analytics" />
									</span>

									<h3 id={`results-${props.simulation.id}`} class="text-sm font-medium">
										Latest results
									</h3>
								</div>

								<dl class="mt-4 grid gap-3 sm:grid-cols-4">
									<For each={r().averageScores}>
										{(score, index) => (
											<div
												class="rounded-lg border px-3 py-3"
												style={{
													"border-color": "var(--border)",
													"background-color": "var(--raised)",
												}}
											>
												<dt class="field-label">Player {index() + 1}</dt>

												<dd
													class="mt-2 text-lg font-medium tabular-nums"
													style={{ color: "var(--ink)" }}
												>
													{score.toFixed(2)}
												</dd>

												<dd class="text-xs" style={{ color: "var(--ink-muted)" }}>
													Average score
												</dd>
											</div>
										)}
									</For>

									<div
										class="rounded-lg border px-3 py-3 sm:col-span-2"
										style={{ "border-color": "var(--border)", "background-color": "var(--raised)" }}
									>
										<dt class="field-label">Average rounds played</dt>

										<dd
											class="mt-2 text-lg font-medium tabular-nums"
											style={{ color: "var(--ink)" }}
										>
											{r().averageRoundsPlayed.toFixed(2)}
										</dd>
									</div>
								</dl>
							</section>
						)}
					</Show>
				</div>
			</Show>
		</li>
	);
};

export { Simulation };
