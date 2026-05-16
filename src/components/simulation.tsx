import type { Accessor, VoidComponent } from "solid-js";
import { createSignal, For, Show } from "solid-js";

import { globalStore, setGlobalStore } from "@/scripts/global";
import { newPlayer } from "@/scripts/player";
import type { Simulation as SimulationType } from "@/scripts/schemas";
import type { SimulationResult } from "@/scripts/simulation";
import { Simulation as SimulationClass } from "@/scripts/simulation";

import { Player } from "./player";

interface Props {
	simulation: SimulationType;
	index: Accessor<number>;
}

const Simulation: VoidComponent<Props> = (props) => {
	const [results, setResults] = createSignal<SimulationResult | null>(null);

	return (
		<li class="p-2">
			<Show
				keyed
				when={globalStore.currentSimulation?.id === props.simulation.id}
				fallback={
					<button
						type="button"
						onClick={() => {
							setGlobalStore("currentSimulation", props.simulation);
						}}
					>
						Select Simulation {props.index() + 1}
					</button>
				}
			>
				<div class="p-2">
					<h2>Simulation {props.index() + 1}</h2>

					<ul class="flex divide-x">
						<For each={props.simulation.players}>
							{(player, index) => (
								<Player player={player} simulation={props.simulation} index={index} />
							)}
						</For>
					</ul>

					<button
						type="button"
						onClick={() => {
							setGlobalStore(
								"simulations",
								globalStore.simulations.filter((s) => s.id !== props.simulation.id),
							);
						}}
					>
						Remove Simulation
					</button>

					<label>
						<p>Repetitions</p>

						<input
							type="number"
							value={props.simulation.repetitions}
							min={1}
							max={10_000}
							step={100}
							onChange={(event) => {
								setGlobalStore(
									"simulations",
									(simulation) => simulation.id === props.simulation.id,
									"repetitions",
									Number(event.target.value),
								);
							}}
						/>
					</label>

					<button
						type="button"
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
						Add Player
					</button>

					<button
						type="button"
						onClick={() => {
							const simulation = new SimulationClass(
								props.simulation.players,
								props.simulation.repetitions,
							);

							const simulationResult = simulation.run();
							setResults(simulationResult);
						}}
					>
						Run Simulation
					</button>

					<Show when={results()}>
						{(r) => (
							<ul>
								<For each={r().averageScores}>
									{(score, index) => (
										<li>
											Player {index() + 1}: {score}
										</li>
									)}
								</For>

								<li>Average Rounds Played: {r().averageRoundsPlayed}</li>
							</ul>
						)}
					</Show>
				</div>
			</Show>
		</li>
	);
};

export { Simulation };
