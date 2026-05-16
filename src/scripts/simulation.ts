import { shuffle } from "es-toolkit";

import { DECK } from "./deck";
import { Player } from "./player";
import type { Card, Player as PlayerConfiguration } from "./schemas";

interface GameResult {
	scores: number[];
	roundsPlayed: number;
}

interface TotalSimulationResult {
	totalScores: number[];
	totalRoundsPlayed: number;
}

interface SimulationResult {
	averageScores: number[];
	averageRoundsPlayed: number;
}

class Simulation {
	private drawPile: Card[];
	private discardPile: Card[];
	private readonly playersConfiguration: PlayerConfiguration[];
	private readonly repetitions: number;
	private players: Player[];
	private readonly results: GameResult[];
	private round: number;
	private turn: number;

	public constructor(playersConfiguration: PlayerConfiguration[], repetitions: number) {
		this.drawPile = shuffle(DECK);
		this.discardPile = [];
		this.playersConfiguration = playersConfiguration;
		this.repetitions = repetitions;
		this.players = playersConfiguration.map((pc) => new Player(pc));
		this.results = [];
		this.round = 0;
		this.turn = 0;
	}

	public run(): SimulationResult {
		console.time("run");

		// Play the game the number of repetitions times
		for (let i = 0; i < this.repetitions; i += 1) {
			this.playGame();
		}

		console.timeEnd("run");

		const totalSimulationResult: TotalSimulationResult = { totalScores: [], totalRoundsPlayed: 0 };
		for (const result of this.results) {
			for (let i = 0; i < result.scores.length; i += 1) {
				totalSimulationResult.totalScores[i] =
					(totalSimulationResult.totalScores[i] ?? 0) + (result.scores[i] ?? 0);
			}
			totalSimulationResult.totalRoundsPlayed += result.roundsPlayed;
		}

		const simulationResult: SimulationResult = {
			averageScores: totalSimulationResult.totalScores.map((score) => score / this.repetitions),
			averageRoundsPlayed: totalSimulationResult.totalRoundsPlayed / this.repetitions,
		};

		return simulationResult;
	}

	private playGame(): void {
		this.players = this.playersConfiguration.map((c) => new Player(c));
		this.round = 0;
		this.turn = Math.floor(Math.random() * this.players.length);

		// Play rounds until a player has reached the score threshold
		while (this.noPlayerHasReachedScoreThreshold() && this.round < 100) {
			this.playRound();

			// console.log(`round ${this.round}`);
			this.round += 1;
		}

		console.log(`game finished in ${this.round} rounds`);

		// When the game is over, calculate the scores of the players and add them to the results
		this.results.push({
			scores: this.players.map((player) => player.score),
			roundsPlayed: this.round,
		});
	}

	private playRound(): void {
		// Reset
		this.drawPile = shuffle(DECK);
		this.discardPile = [];
		for (const player of this.players) {
			player.state = "playing";
		}

		// Play turns until there is one player left or a player has 'Flip 7'
		this.turn = this.round;
		while (this.moreThanOnePlayerInGame() && this.noOneHasFlip7() && this.turn < 100) {
			const player = this.players[this.turn % this.players.length];
			if (!player) {
				throw new Error("Player not found");
			}

			// Play the turn of the current player
			this.playTurn(player);

			// Increment the turn and wrap around if it exceeds the number of players
			this.turn += 1;
		}

		// Move the cards from the players' hands to the discard pile
		for (const player of this.players) {
			player.score += player.calculateScore();
			this.discardPile.push(...player.cards);
			player.cards = [];
		}
	}

	private playTurn(player: Player): void {
		// Draw a card from the draw pile
		const card = this.drawPile.shift();

		// If the draw pile is empty, shuffle the discard pile and play the turn again
		if (card === undefined) {
			if (this.discardPile.length === 0) {
				throw new Error("Draw pile is empty and discard pile is empty");
			}

			this.drawPile = shuffle(this.discardPile);
			this.discardPile = [];
			this.playTurn(player);
			return;
		}

		// Add the card to the player's hand
		player.cards.push(card);

		// If the player uses the 'threshold' strategy
		// and has reached the intended threshold, end the turn
		if (
			player.strategy.type === "threshold" &&
			player.calculateScore() >= player.strategy.threshold
		) {
			player.state = "out";
			return;
		}

		// If the player uses the 'numberOfCards' strategy
		// and has reached the intended number of cards, end the turn
		if (
			player.strategy.type === "numberOfCards" &&
			player.cards.length >= player.strategy.numberOfCards
		) {
			player.state = "out";
			return;
		}

		// If the player uses the 'flip7' strategy, always play on...
		if (player.strategy.type === "flip7") {
			/* empty */
		}

		// If the player uses the 'catchLeader' strategy,
		// only stop if the player's score plus their card's score
		// is greater than or equal to the leading player's score
		if (player.strategy.type === "catchLeader") {
			const leadingPlayer = this.leadingPlayer();

			if (player.score + player.calculateScore() >= leadingPlayer.score) {
				player.state = "out";
				return;
			}
		}

		// If the card is a bonus card with no immediate impact, end the turn (player still in)
		if (
			card === "+2" ||
			card === "+4" ||
			card === "+6" ||
			card === "+8" ||
			card === "+10" ||
			card === "*2" ||
			card === "second chance"
		) {
			return;
		}

		// If the player has 'Flip 7', end the turn
		if (player.hasFlip7()) {
			player.state = "out";
			return;
		}

		if (player.hasDuplicateNumberCard()) {
			if (player.cards.includes("second chance")) {
				player.cards.pop();
				player.cards = player.cards.filter((c) => c !== "second chance");
			} else {
				this.discardPile.push(...player.cards);
				player.cards = [];
				player.state = "out";
			}
			return;
		}

		// If the card is 'Flip 3', play the turn of a random player 3 times
		if (card === "flip3") {
			const leadingPlayer = this.leadingPlayer();

			// Play the turn of the leading player 3 times, if the player is out of the game, stop
			for (let i = 0; i < 3; i += 1) {
				this.playTurn(leadingPlayer);
				if (leadingPlayer.state === "out") {
					break;
				}
			}
			return;
		}

		if (card === "freeze") {
			const leadingPlayer = this.leadingPlayer();

			leadingPlayer.state = "out";
		}
	}

	private moreThanOnePlayerInGame(): boolean {
		return this.players.filter((player) => player.state === "playing").length > 1;
	}

	private noOneHasFlip7(): boolean {
		return this.players.every((player) => !player.hasFlip7());
	}

	private noPlayerHasReachedScoreThreshold(): boolean {
		return this.players.every((player) => !player.hasReachedScoreThreshold());
	}

	private leadingPlayer(): Player {
		const [leadingPlayer] = this.players.toSorted((a, b) => b.score - a.score);
		if (!leadingPlayer) {
			throw new Error("Leading player not found");
		}
		return leadingPlayer;
	}
}

export { Simulation };
export type { SimulationResult };
