import { newPlayer } from "./player";
import type { Simulation } from "./schemas";

const newSimulation = (): Simulation => ({
	id: globalThis.crypto.randomUUID(),
	players: Array.from({ length: 4 }, newPlayer),
	repetitions: 1000,
});

export { newSimulation };
