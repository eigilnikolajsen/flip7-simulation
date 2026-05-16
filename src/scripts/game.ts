import { newPlayer } from "./player";
import type { Simulation } from "./schemas";

const newSimulation = (): Simulation => ({
	id: globalThis.crypto.randomUUID(),
	players: Array.from({ length: 4 }, (_, index) => newPlayer(index)),
	repetitions: 1000,
});

export { newSimulation };
