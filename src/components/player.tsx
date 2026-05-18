import type { Accessor, VoidComponent } from "solid-js";
import { For, Show } from "solid-js";

import { setGlobalStore } from "@/scripts/global";
import type { Player as PlayerType, Simulation } from "@/scripts/schemas";

import { Icon } from "./icon";

interface Props {
	player: PlayerType;
	simulation: Simulation;
	index: Accessor<number>;
}

const STRATEGIES = [
	{ value: "numberOfCards" as const, label: "Stop at card count" },
	{ value: "threshold" as const, label: "Stop at hand score" },
	{ value: "flip7" as const, label: "Flip 7" },
	{ value: "catchLeader" as const, label: "Catch the leader" },
] as const;

const Player: VoidComponent<Props> = (props) => {
	const strategyId = `strategy-${props.simulation.id}-${props.player.id}`;
	const cardsId = `cards-${props.simulation.id}-${props.player.id}`;
	const thresholdId = `threshold-${props.simulation.id}-${props.player.id}`;

	return (
		<article
			class="flex w-[min(100%,17.5rem)] shrink-0 flex-col gap-3 rounded-lg border p-4"
			style={{ "border-color": "var(--border)", "background-color": "var(--raised)" }}
			aria-labelledby={`player-title-${props.simulation.id}-${props.player.id}`}
		>
			<div class="flex items-start justify-between gap-2">
				<div class="min-w-0">
					<h3
						id={`player-title-${props.simulation.id}-${props.player.id}`}
						class="text-sm font-medium"
						style={{ color: "var(--ink)" }}
					>
						Player {props.index() + 1}
					</h3>

					<p class="text-xs leading-snug" style={{ color: "var(--ink-muted)" }}>
						Strategy and parameters for this seat.
					</p>
				</div>

				<button
					type="button"
					class="btn btn-ghost -mt-1 -mr-2 min-w-11 px-2"
					aria-label={`Remove player ${props.index() + 1}`}
					onClick={() => {
						setGlobalStore(
							"simulations",
							(simulation) => simulation.id === props.simulation.id,
							"players",
							props.simulation.players.filter((p) => p.id !== props.player.id),
						);
					}}
				>
					<Icon icon="delete" />
				</button>
			</div>

			<div class="space-y-2">
				<label class="block space-y-2" for={strategyId}>
					<span class="field-label">Strategy</span>

					<div class="relative">
						<select
							id={strategyId}
							class="select"
							value={props.player.strategy.type}
							onChange={(event) => {
								const type = event.target.value;

								let strategy: PlayerType["strategy"] = { type: "flip7" };

								if (type === "numberOfCards") {
									strategy = { type, numberOfCards: 3 };
								} else if (type === "threshold") {
									strategy = { type, threshold: 30 };
								} else if (type === "flip7" || type === "catchLeader") {
									strategy = { type };
								}

								setGlobalStore(
									"simulations",
									(simulation) => simulation.id === props.simulation.id,
									"players",
									(player) => player.id === props.player.id,
									"strategy",
									strategy,
								);
							}}
						>
							<For each={STRATEGIES}>
								{(strategy) => <option value={strategy.value}>{strategy.label}</option>}
							</For>
						</select>

						<Icon icon="keyboard_arrow_down" class="absolute top-1/2 right-2 -translate-y-1/2" />
					</div>
				</label>
			</div>

			<Show
				when={props.player.strategy.type === "numberOfCards" ? props.player.strategy : undefined}
			>
				{(strategy) => (
					<label class="block space-y-2" for={cardsId}>
						<span class="field-label">Card stop count</span>

						<input
							id={cardsId}
							class="input tabular-nums"
							type="number"
							min={1}
							max={20}
							value={strategy().numberOfCards}
							onChange={(event) => {
								setGlobalStore(
									"simulations",
									(simulation) => simulation.id === props.simulation.id,
									"players",
									(player) => player.id === props.player.id,
									"strategy",
									{ type: "numberOfCards", numberOfCards: Number(event.target.value) },
								);
							}}
						/>
					</label>
				)}
			</Show>

			<Show when={props.player.strategy.type === "threshold" ? props.player.strategy : undefined}>
				{(strategy) => (
					<label class="block space-y-2" for={thresholdId}>
						<span class="field-label">Score threshold</span>

						<input
							id={thresholdId}
							class="input tabular-nums"
							type="number"
							value={strategy().threshold}
							onChange={(event) => {
								setGlobalStore(
									"simulations",
									(simulation) => simulation.id === props.simulation.id,
									"players",
									(player) => player.id === props.player.id,
									"strategy",
									{ type: "threshold", threshold: Number(event.target.value) },
								);
							}}
						/>
					</label>
				)}
			</Show>
		</article>
	);
};

export { Player };
