import type { Accessor, VoidComponent } from "solid-js";

import { setGlobalStore } from "@/scripts/global";
import type { Player as PlayerType, Simulation } from "@/scripts/schemas";

interface Props {
	player: PlayerType;
	simulation: Simulation;
	index: Accessor<number>;
}

const Player: VoidComponent<Props> = (props) => (
	<li class="p-2">
		<h3>Player {props.index() + 1}</h3>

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
			Remove Player
		</button>
	</li>
);

export { Player };
