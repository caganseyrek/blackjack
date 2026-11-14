import { describe, expect, it } from "vitest";

import type { ICard } from "@/logic/deck-utils";
import { getCardValue, getHandValue, hasNaturalBlackjack } from "@/logic/game-utils";

describe("Game Utilities", () => {
  describe("'getCardValue' function", () => {
    it("Correctly calculates the card value", () => {
      const fiveOfSpadesValue: number = getCardValue({ suit: "spades", rank: "5" });
      const aceOfHeartsValue: number = getCardValue({ suit: "hearts", rank: "A" });
      const kingOfDiamondsValue: number = getCardValue({ suit: "diamonds", rank: "K" });

      expect(fiveOfSpadesValue).toBe(5);
      expect(aceOfHeartsValue).toBe(11);
      expect(kingOfDiamondsValue).toBe(10);
    });
  });

  describe("'getHandValue' function", () => {
    it("Returns '0' when hand is empty", () => {
      const handValue = getHandValue([]);
      expect(handValue).toBe(0);
    });

    it("Returns the card value for a single card", () => {
      const firstHandValue = getHandValue([{ rank: "10", suit: "clubs" }]);
      const secondHandValue = getHandValue([{ rank: "Q", suit: "clubs" }]);

      expect(firstHandValue).toBe(10);
      expect(secondHandValue).toBe(10);
    });

    it("Returns correct value for a hand without aces", () => {
      const exampleHand: ICard[] = [
        { suit: "spades", rank: "5" },
        { suit: "diamonds", rank: "K" },
        { suit: "hearts", rank: "3" },
      ];

      const handValue = getHandValue(exampleHand);

      expect(handValue).toBe(18);
    });

    it("Returns correct value for a hand with a single ace (below or equal to 21)", () => {
      const firstExampleHand: ICard[] = [
        { suit: "clubs", rank: "A" },
        { suit: "hearts", rank: "Q" },
        { suit: "spades", rank: "6" },
      ];

      const secondExampleHand: ICard[] = [
        { suit: "clubs", rank: "A" },
        { suit: "hearts", rank: "Q" },
      ];

      const firstHandValue = getHandValue(firstExampleHand);
      const secondHandValue = getHandValue(secondExampleHand);

      expect(firstHandValue).toBe(17);
      expect(secondHandValue).toBe(21);
    });

    it("Returns correct value for a hand with multiple aces (below or equal to 21)", () => {
      const firstExampleHand: ICard[] = [
        { suit: "clubs", rank: "A" },
        { suit: "spades", rank: "A" },
        { suit: "hearts", rank: "Q" },
      ];

      const secondExampleHand: ICard[] = [
        { suit: "diamonds", rank: "A" },
        { suit: "hearts", rank: "A" },
      ];

      const firstHandValue = getHandValue(firstExampleHand);
      const secondHandValue = getHandValue(secondExampleHand);

      expect(firstHandValue).toBe(12);
      expect(secondHandValue).toBe(12);
    });

    it("Returns correct value for a hand with a single ace (above 21)", () => {
      const exampleHand: ICard[] = [
        { suit: "clubs", rank: "A" },
        { suit: "spades", rank: "K" },
        { suit: "diamonds", rank: "Q" },
      ];

      const handValue = getHandValue(exampleHand);

      expect(handValue).toBe(21);
    });

    it("Returns correct value for a hand with multiple aces (above 21)", () => {
      const exampleHand: ICard[] = [
        { suit: "spades", rank: "A" },
        { suit: "clubs", rank: "A" },
        { suit: "spades", rank: "K" },
        { suit: "diamonds", rank: "Q" },
      ];

      const handValue = getHandValue(exampleHand);

      expect(handValue).toBe(22);
    });
  });

  describe("'hasNaturalBlackjack' function", () => {
    it("Correctly identifies a natural blackjack", () => {
      const exampleHand: ICard[] = [
        { suit: "spades", rank: "A" },
        { suit: "diamonds", rank: "Q" },
      ];

      const result = hasNaturalBlackjack(exampleHand);
      expect(result).toBe(true);
    });

    it("Correctly identifies a non-natural blackjack", () => {
      const exampleHand: ICard[] = [
        { suit: "spades", rank: "A" },
        { suit: "diamonds", rank: "Q" },
        { suit: "hearts", rank: "K" },
      ];

      const result = hasNaturalBlackjack(exampleHand);
      expect(result).toBe(false);
    });
  });

  describe("'shouldReshuffle' function", () => {
    it("Correctly concludes a reshuffle is needed with a single deck", () => {});
  });
});
