import type { Accessor, VoidComponent } from "solid-js";
import { For, Show } from "solid-js";

import { globalStore, setGlobalStore } from "@/scripts/global";
import { newPlayer } from "@/scripts/player";
import { runSimulation } from "@/scripts/run-simulation";
import type { Simulation as SimulationType } from "@/scripts/schemas";

import { Player } from "./player";

interface Props {
	simulation: SimulationType;
	index: Accessor<number>;
}

const Simulation: VoidComponent<Props> = (props) => (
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
							newPlayer(),
						);
					}}
				>
					Add Player
				</button>

				<button
					type="button"
					onClick={() => {
						console.log(runSimulation(props.simulation));
					}}
				>
					Run Simulation
				</button>
			</div>
		</Show>
	</li>
);

export { Simulation };
