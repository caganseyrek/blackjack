import type { ICard } from "@/logic/deck-utils";

import type { TGameOutcome, TGameOutcomeReason } from "@/types";

const RESHUFFLE_TRESHOLD: number = 0.25;

export function getCardValue(card: ICard): number {
  if (card.rank === "A") return 11;
  if (["J", "Q", "K"].includes(card.rank)) return 10;
  return Number(card.rank);
}

export function getHandValue(cards: ICard[]) {
  let totalValue: number = 0;
  let aceCount: number = 0;

  for (const card of cards) {
    // Count total value of the hand
    totalValue += getCardValue(card);

    // Count all the aces
    if (card.rank === "A") aceCount++;
  }

  // If total value is above 21 and the hand has aces,
  // remove 10 from the hand for each ace (count aces as 1 instead of 11)
  while (totalValue > 21 && aceCount > 0) {
    totalValue -= 10;
    aceCount--;
  }
  return totalValue;
}

export function hasNaturalBlackjack(cards: ICard[]): boolean {
  // Only if the hand has 21 immediately after cards are dealed
  return getHandValue(cards) === 21 && cards.length === 2;
}

export function shouldReshuffle(cards: ICard[], deckCount: number): boolean {
  return cards.length <= deckCount * 52 * RESHUFFLE_TRESHOLD;
}

export function getOutcomeDetails(
  outcome: TGameOutcome | null,
  outcomeReason: TGameOutcomeReason | null,
): { outcomeText: string; outcomeReasonText: string; outcomeClassNames: string } {
  let outcomeText: string = "";
  let outcomeReasonText: string = "";
  let outcomeClassNames: string = "";

  if (outcome === "player_blackjack") outcomeText = "Blackjack! You win!";
  else if (outcome === "dealer_blackjack") outcomeText = "Dealer has blackjack!";
  else if (outcome === "player_wins") outcomeText = "You win!";
  else if (outcome === "dealer_wins") outcomeText = "Dealer wins!";
  else outcomeText = "Push - it's a tie!";

  if (outcomeReason === "natural_blackjack") outcomeReasonText = "Natural blackjack";
  else if (outcomeReason === "player_bust") outcomeReasonText = "You busted!";
  else if (outcomeReason === "dealer_bust") outcomeReasonText = "Dealer busted!";
  else if (outcomeReason === "higher_total") outcomeReasonText = "Higher hand total";
  else outcomeReasonText = "Equal totals";

  if (outcome === "player_blackjack" || outcome === "player_wins") {
    outcomeClassNames = "border-win-border bg-win-bg text-win";
  } else if (outcome === "dealer_blackjack" || outcome === "dealer_wins") {
    outcomeClassNames = "border-loss-border bg-loss-bg text-loss";
  } else {
    outcomeClassNames = "border-push-border bg-push-bg text-push";
  }

  return { outcomeText, outcomeReasonText, outcomeClassNames };
}
