import type { Player } from "./schemas";

const newPlayer = (): Player => ({ id: globalThis.crypto.randomUUID(), strategy: "random" });

export { newPlayer };
