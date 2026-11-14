import { describe, expect, it } from "vitest";

import { createNewDeck, RANKS, SUITS } from "@/logic/deck-utils";

describe("Deck Utilities", () => {
  it("Creates a new deck", () => {
    const newDeck = createNewDeck();

    expect(newDeck).toHaveLength(52);
  });

  it("Contains every rank and suit only once when creating a single deck", () => {
    const newDeck = createNewDeck();

    for (const suit of SUITS) {
      for (const rank of RANKS) {
        const matchingCards = newDeck.filter((card) => card.suit === suit && card.rank === rank);

        expect(matchingCards).toHaveLength(1);
      }
    }
  });

  it("Creates the multiple decks", () => {
    const randomNumber = Math.floor(Math.random() * (8 - 2) + 2); // Random number of decks between 2 and 8
    const newDeck = createNewDeck(randomNumber);

    expect(newDeck).toHaveLength(randomNumber * 52);
  });

  it("Contains the expected number of each card once when using multiple decks", () => {
    const randomNumber = Math.floor(Math.random() * (8 - 2) + 2); // Random number of decks between 2 and 8
    const newDeck = createNewDeck(randomNumber);

    for (const suit of SUITS) {
      for (const rank of RANKS) {
        const matchingCards = newDeck.filter((card) => card.suit === suit && card.rank === rank);

        expect(matchingCards).toHaveLength(randomNumber);
      }
    }
  });

  it("Falls back to one deck when given an invalid number", () => {
    const invalidValues = [-1, 0, 0.75, NaN, Infinity];

    for (const value of invalidValues) {
      const newDeck = createNewDeck(value);
      expect(newDeck).toHaveLength(52);
    }
  });
});
