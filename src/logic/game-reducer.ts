import { getHandValue, hasNaturalBlackjack } from "@/logic/game-utils";

import type { IBlackjackGameState, IHands, TGameAction } from "@/types";

function playDealerTurn(gameState: IBlackjackGameState): IBlackjackGameState {
  let _dealerHand = gameState.hands.dealer;
  let _remainingDeck = gameState.currentDeck;

  // Hands before dealer's hand is checked if it is below 17
  const currentHands: IHands = { ...gameState.hands, dealer: _dealerHand };

  // If dealer's hand value is below 17, they draw cards until it is 17 or above
  while (getHandValue(_dealerHand) < 17 && _remainingDeck.length > 0) {
    const [drawnCard, ...deckAfterDrawingCard] = _remainingDeck;
    _dealerHand = [..._dealerHand, drawnCard];
    _remainingDeck = deckAfterDrawingCard;
  }

  // Hands after dealer's hand is checked if it is below 17
  const finalHands: IHands = { ...currentHands, dealer: _dealerHand };

  const playerTotal = getHandValue(finalHands.player);
  const dealerTotal = getHandValue(_dealerHand);

  if (dealerTotal > 21) {
    // Dealer losts when their hand goes over 21
    return {
      phase: "ended",
      outcome: "player_wins",
      outcomeReason: "dealer_bust",
      currentDeck: _remainingDeck,
      hands: finalHands,
      showDealerCard: true,
    };
  } else if (playerTotal > dealerTotal) {
    // Player wons if their hand value is greater than the dealer's hand value
    return {
      phase: "ended",
      outcome: "player_wins",
      outcomeReason: "higher_total",
      currentDeck: _remainingDeck,
      hands: finalHands,
      showDealerCard: true,
    };
  } else if (dealerTotal > playerTotal) {
    // Dealer wons if their hand value is greater than the player's hand value
    return {
      phase: "ended",
      outcome: "dealer_wins",
      outcomeReason: "higher_total",
      currentDeck: _remainingDeck,
      hands: finalHands,
      showDealerCard: true,
    };
  }

  // If none of the conditions met, it means they have equal hands which is a tie
  return {
    phase: "ended",
    outcome: "push",
    outcomeReason: "equal_total",
    currentDeck: _remainingDeck,
    hands: finalHands,
    showDealerCard: true,
  };
}

export function gameReducer(state: IBlackjackGameState, action: TGameAction): IBlackjackGameState {
  switch (action.type) {
    case "START_GAME":
      // If game is already started, we just return the current state
      if (state.phase === "player_turn" || state.phase === "dealer_turn") {
        return state;
      }

      // Draw the initial cards and put give them into hands of player and dealer
      const [dealer1, player1, dealer2, player2, ...deckAfterInitialCards] = action.startingDeck;
      const initialHands: IHands = {
        dealer: [dealer1, dealer2],
        player: [player1, player2],
      };

      // Check if either dealer of player has a natural blackjack
      const playerHasBlackjack = hasNaturalBlackjack(initialHands.player);
      const dealerHasBlackjack = hasNaturalBlackjack(initialHands.dealer);

      const gameStateAfterStart: IBlackjackGameState = {
        phase: "player_turn",
        outcome: null,
        outcomeReason: null,
        currentDeck: deckAfterInitialCards,
        hands: initialHands,
        showDealerCard: false,
      };

      if (playerHasBlackjack && dealerHasBlackjack) {
        // Player and dealer has a blackjack, so game is a tie
        return {
          ...gameStateAfterStart,
          phase: "ended",
          outcome: "push",
          outcomeReason: "natural_blackjack",
          showDealerCard: true,
        };
      } else if (playerHasBlackjack) {
        // Player wons the game with a blackjack
        return {
          ...gameStateAfterStart,
          phase: "ended",
          outcome: "player_blackjack",
          outcomeReason: "natural_blackjack",
          showDealerCard: true,
        };
      } else if (dealerHasBlackjack && ["10", "J", "Q", "K", "A"].includes(initialHands.dealer[1].rank)) {
        // If dealer has a natural blackjack AND if their face-up card has value of 10 or 11
        // We only declare the dealer won by checking the face-down card, if the face-up card has value of 10 or 11.
        return {
          ...gameStateAfterStart,
          phase: "ended",
          outcome: "dealer_blackjack",
          outcomeReason: "natural_blackjack",
          showDealerCard: true,
        };
      }

      // If nobody immediately won, we return the next state
      return gameStateAfterStart;

    case "HIT":
      // If it isn't player's turn, we just return the current game state
      if (state.phase !== "player_turn") {
        return state;
      }

      // TODO
      if (state.currentDeck.length === 0) {
        return state;
      }

      // Draw a card and put into the player's hand
      const [drawnCard, ...deckAfterHit] = state.currentDeck;
      const updatedPlayerHand = [...state.hands.player, drawnCard];

      const gameStateAfterHit: IBlackjackGameState = {
        ...state,
        hands: {
          ...state.hands,
          player: updatedPlayerHand,
        },
        currentDeck: deckAfterHit,
      };

      const playerTotalAfterHit = getHandValue(updatedPlayerHand);
      if (playerTotalAfterHit > 21) {
        // If player goes above 21, they lose the game and dealer wins
        return {
          ...gameStateAfterHit,
          phase: "ended",
          outcome: "dealer_wins",
          outcomeReason: "player_bust",
          showDealerCard: true,
        };
      } else if (playerTotalAfterHit === 21) {
        // If player hits 21 total, the turn goes to dealer immediately
        return playDealerTurn({ ...gameStateAfterHit, phase: "dealer_turn" });
      }
      return gameStateAfterHit;

    case "STAND":
      // If it isn't player's turn, we just return the current game state
      if (state.phase !== "player_turn") {
        return state;
      }
      return playDealerTurn({ ...state, phase: "dealer_turn" });

    default:
      return state;
  }
}
