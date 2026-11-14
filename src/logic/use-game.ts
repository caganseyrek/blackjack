import { useReducer } from "react";

import { createNewDeck, type ICard } from "@/logic/deck-utils";
import { gameReducer } from "@/logic/game-reducer";
import { shouldReshuffle } from "@/logic/game-utils";

import type { IBlackjackGameState, IUseBlackjackGameReturnType } from "@/types";

function createInitialState(deckCount: number): IBlackjackGameState {
  return {
    phase: "not_started",
    outcome: null,
    outcomeReason: null,
    hands: { dealer: [], player: [] },
    currentDeck: createNewDeck(deckCount),
    showDealerCard: false,
  };
}

export function useGame(deckCount: number = 1): IUseBlackjackGameReturnType {
  const [state, dispatch] = useReducer(gameReducer, deckCount, createInitialState);

  function startGame() {
    // Create a new deck if we need resuffling, continue with the current deck otherwise
    const startingDeck: ICard[] = shouldReshuffle(state.currentDeck, deckCount)
      ? createNewDeck(deckCount)
      : state.currentDeck;

    dispatch({ type: "START_GAME", startingDeck });
  }

  function hit() {
    dispatch({ type: "HIT" });
  }

  function stand() {
    dispatch({ type: "STAND" });
  }

  return {
    gameState: {
      phase: state.phase,
      outcome: state.outcome,
      outcomeReason: state.outcomeReason,
      hands: state.hands,
      showDealerCard: state.showDealerCard,
      remainingCardCount: state.currentDeck.length,
      deckCount,
    },
    startGame,
    hit,
    stand,
  };
}
