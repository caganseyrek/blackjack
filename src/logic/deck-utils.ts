export const SUITS = ["clubs", "diamonds", "hearts", "spades"] as const;
export const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"] as const;

export interface ICard {
  readonly suit: (typeof SUITS)[number];
  readonly rank: (typeof RANKS)[number];
}

export function createNewDeck(deckCount: number = 1): ICard[] {
  // We set the deck count to 1 as fallback for values <= 0
  if (!Number.isInteger(deckCount) || deckCount <= 0) {
    deckCount = 1;
  }

  const cards: ICard[] = Array.from({ length: deckCount }, () =>
    SUITS.flatMap((suit) => RANKS.map((rank) => ({ suit, rank }))),
  ).flat();

  // Shuffle the newly created deck
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
