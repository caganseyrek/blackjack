import type { ICard } from "@/logic/deck-utils";

export type TGamePhase = "not_started" | "dealer_turn" | "player_turn" | "ended";
export type TGameOutcome = "player_blackjack" | "dealer_blackjack" | "player_wins" | "dealer_wins" | "push" | null;
export type TGameOutcomeReason =
  "natural_blackjack" | "player_bust" | "dealer_bust" | "higher_total" | "equal_total" | null;

export interface IHands {
  dealer: ICard[];
  player: ICard[];
}

export type TGameAction =
  | {
      type: "START_GAME";
      startingDeck: ICard[];
    }
  | { type: "HIT" }
  | { type: "STAND" };

export interface IBlackjackGameState {
  phase: TGamePhase;
  outcome: TGameOutcome;
  outcomeReason: TGameOutcomeReason;
  currentDeck: ICard[];
  hands: IHands;
  showDealerCard: boolean;
}

export interface IBlackjackGameViewState extends Omit<IBlackjackGameState, "currentDeck"> {
  remainingCardCount: number;
  deckCount: number;
}

export interface IUseBlackjackGameReturnType {
  gameState: IBlackjackGameViewState;
  startGame: () => void;
  hit: () => void;
  stand: () => void;
}
