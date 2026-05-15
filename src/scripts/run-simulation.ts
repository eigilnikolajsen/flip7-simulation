import type { Card, Player, Simulation } from "./schemas";

interface PlayerState {
	id: string;
	cards: Card[];
	score: number;
}

// const isNumberCard = (card: Card): boolean => typeof card === "number";

// const hasFlip7 = (player: PlayerState): boolean =>
// 	player.cards.filter((card) => isNumberCard(card)).length === 7;

const simulateGame = (players: Player[]): Record<string, number>[] => {
	const playerStates: PlayerState[] = players.map((player) => ({
		id: player.id,
		cards: [],
		score: 0,
	}));
	return playerStates.map((playerState) => ({ [playerState.id]: playerState.score }));
};

const runSimulation = (simulation: Simulation): Record<string, number>[][] => {
	const { repetitions, players } = simulation;

	const scoreBoard: ReturnType<typeof simulateGame>[] = [];
	for (let i = 0; i < repetitions; i += 1) {
		const result = simulateGame(players);
		scoreBoard.push(result);
	}

	return scoreBoard;
};

export { runSimulation };
