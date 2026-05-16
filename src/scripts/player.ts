import type { Card, Player as PlayerConfiguration } from "./schemas";

const newPlayer = (index: number): PlayerConfiguration => ({
	id: globalThis.crypto.randomUUID(),
	index,
	strategy: { type: "numberOfCards", numberOfCards: 3 },
});

class Player {
	public readonly id: string;
	public readonly index: number;
	public readonly strategy: PlayerConfiguration["strategy"];
	public cards: Card[];
	public score: number;
	public state: "playing" | "out";
	private static readonly SCORE_THRESHOLD = 200;

	public constructor(configuration: PlayerConfiguration) {
		this.id = configuration.id;
		this.index = configuration.index;
		this.strategy = configuration.strategy;
		this.cards = [];
		this.score = 0;
		this.state = "playing";
	}

	public hasReachedScoreThreshold(): boolean {
		return this.score >= Player.SCORE_THRESHOLD;
	}

	public hasFlip7(): boolean {
		return this.cards.filter((card) => typeof card === "number").length === 7;
	}

	public hasDuplicateNumberCard(): boolean {
		const numberCards = this.cards.filter((card) => typeof card === "number");
		return numberCards.length !== new Set(numberCards).size;
	}

	public calculateScore(): number {
		let score = 0;
		for (const card of this.cards) {
			if (typeof card === "number") {
				score += card;
			}
			if (typeof card === "string" && card.startsWith("+")) {
				score += Number(card.slice(1));
			}
		}
		if (this.hasFlip7()) {
			score += 15;
		}
		return this.cards.includes("*2") ? score * 2 : score;
	}
}

export { newPlayer, Player };
