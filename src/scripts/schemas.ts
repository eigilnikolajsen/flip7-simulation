import * as v from "valibot";

type Card = v.InferOutput<typeof cardSchema>;
const cardSchema = v.union([
	v.literal(0),
	v.literal(1),
	v.literal(2),
	v.literal(3),
	v.literal(4),
	v.literal(5),
	v.literal(6),
	v.literal(7),
	v.literal(8),
	v.literal(9),
	v.literal(10),
	v.literal(11),
	v.literal(12),
	v.literal("flip3"),
	v.literal("second chance"),
	v.literal("freeze"),
	v.literal("+2"),
	v.literal("+4"),
	v.literal("+6"),
	v.literal("+8"),
	v.literal("+10"),
	v.literal("*2"),
]);

type Player = v.InferOutput<typeof playerSchema>;
const playerSchema = v.object({
	id: v.string(),
	index: v.number(),
	strategy: v.variant("type", [
		v.object({ type: v.literal("numberOfCards"), numberOfCards: v.number() }),
		v.object({ type: v.literal("threshold"), threshold: v.number() }),
		v.object({ type: v.literal("flip7") }),
		v.object({ type: v.literal("catchLeader") }),
	]),
});

type Simulation = v.InferOutput<typeof simulationSchema>;
const simulationSchema = v.object({
	id: v.string(),
	players: v.array(playerSchema),
	repetitions: v.pipe(v.number(), v.minValue(1), v.maxValue(10_000)),
});

type GlobalStore = v.InferOutput<typeof globalStoreSchema>;
const globalStoreSchema = v.object({
	currentSimulation: v.nullable(simulationSchema),
	simulations: v.array(simulationSchema),
});

export { globalStoreSchema, playerSchema, simulationSchema };
export type { Card, GlobalStore, Player, Simulation };
