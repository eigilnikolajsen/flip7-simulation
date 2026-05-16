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

const Player: VoidComponent<Props> = (props) => (
	<li class="p-2">
		<h3>Player {props.index() + 1}</h3>

		<select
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
			<For each={["numberOfCards", "threshold", "flip7", "catchLeader"]}>
				{(strategy) => <option value={strategy}>{strategy}</option>}
			</For>
		</select>

		<Show when={props.player.strategy.type === "numberOfCards" ? props.player.strategy : undefined}>
			{(strategy) => (
				<label>
					<p>Number of Cards</p>

					<input
						type="number"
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
				<label>
					<p>Threshold</p>

					<input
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

		<button
			type="button"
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
	</li>
);

export { Player };
