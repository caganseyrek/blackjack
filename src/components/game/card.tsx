import type { ICard } from "@/logic/deck-utils";

import { cn } from "@/shared/utils";

interface ICardProps {
  card: ICard;
  isFaceDown?: boolean;
}

interface INormalizedCardProps {
  rank: {
    text: string;
    icon: string;
  };
  suit: {
    text: string;
    icon: string;
  };
  isRed: boolean;
}

function normalizeCard(card: ICard): INormalizedCardProps {
  let _rank: string = "";
  let _icon: string = "";

  if (card.rank === "A") _rank = "Ace";
  else if (card.rank === "K") _rank = "King";
  else if (card.rank === "Q") _rank = "Queen";
  else if (card.rank === "J") _rank = "Jack";
  else _rank = card.rank;

  if (card.suit === "clubs") _icon = "♣";
  else if (card.suit === "diamonds") _icon = "♦";
  else if (card.suit === "hearts") _icon = "♥";
  else _icon = "♠";

  return {
    rank: {
      text: _rank,
      icon: card.rank.toUpperCase(),
    },
    suit: {
      text: card.suit.slice(0, 1).toUpperCase() + card.suit.slice(1),
      icon: _icon,
    },
    isRed: ["hearts", "diamonds"].includes(card.suit),
  };
}

export function Card({ card, isFaceDown }: ICardProps) {
  const { rank, suit, isRed } = normalizeCard(card);

  const cardFaceStyles: string = "absolute inset-[0] backface-hidden";

  function CardCorner({ side }: { side: "top-left" | "bottom-right" }) {
    return (
      <div
        className={cn(
          "absolute flex flex-col items-center gap-0.5",
          side === "top-left"
            ? "top-2.5 left-2.5 max-sm:top-1.5 max-sm:left-1.5"
            : "right-2.5 bottom-2.5 rotate-180 max-sm:right-1.5 max-sm:bottom-1.5",
        )}>
        <span className="text-xl leading-none font-bold">{rank.icon}</span>
      </div>
    );
  }

  return (
    <div className="aspect-5/7 w-30 shrink-0 animate-[fade-in-up_300ms_ease-out_both] perspective-[1000px] max-sm:w-20">
      <div
        className={cn(
          "relative size-full transition-transform duration-400 ease-in-out transform-3d",
          !isFaceDown && "-rotate-y-180",
        )}>
        <div
          draggable={false}
          className={cn(
            cardFaceStyles,
            "bg-ivory rotate-y-180 overflow-hidden rounded-xl select-none",
            isRed ? "text-red-700" : "text-black",
          )}>
          {/* Center Suit */}
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center",
              card.suit === "hearts" ? "text-4xl max-sm:text-2xl" : "text-5xl max-sm:text-3xl",
            )}>
            {suit.icon}
          </div>
          <CardCorner side="top-left" />
          <CardCorner side="bottom-right" />
        </div>

        {/* Card Back */}
        <div
          draggable={false}
          className={cn(
            "border-ivory bg-ivory aspect-5/7 w-full rotate-y-0 overflow-hidden rounded-xl border p-0.75",
            cardFaceStyles,
          )}>
          <div className="relative h-full w-full rounded-lg bg-red-800 p-2">
            <div className="border-ivory relative flex h-full w-full items-center justify-center overflow-hidden rounded-sm border bg-red-900">
              <div
                className="absolute inset-[-50%] opacity-50"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, transparent 0px, transparent 7px, #f4f1e8 7px, #f4f1e8 8px), repeating-linear-gradient(-45deg, transparent 0px, transparent 7px, #f4f1e8 7px, #f4f1e8 8px)",
                }}
              />

              <div className="border-ivory relative flex aspect-square w-[52%] rotate-45 items-center justify-center border-2 bg-red-800 shadow-lg">
                <span className="text-ivory -rotate-45 text-2xl font-black">
                  <svg
                    viewBox="0 0 160 123"
                    className="fill-ivory h-5.75 w-7.5 max-sm:h-3.75 max-sm:w-5"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M69.9983 11.2034C70.804 10.1232 70.6512 8.58597 69.5654 7.78742C62.8209 2.82726 55.0462 0 46.7692 0C20.9393 0 0 27.5345 0 61.5C0 92.0153 16.9013 117.34 39.066 122.17C40.5246 122.488 41.8462 121.334 41.8462 119.842V96.445C41.8462 95.4773 41.2695 94.6149 40.437 94.1208C32.6677 89.5093 27.0769 76.6465 27.0769 61.5C27.0769 42.4793 35.8935 27.06 46.7692 27.06C49.8084 27.06 52.6869 28.2641 55.257 30.4144C56.7738 31.6835 59.3072 31.2401 60.0214 29.3964C62.6123 22.7072 65.9877 16.5808 69.9983 11.2034Z" />
                    <path d="M53.1015 94.1208C52.2689 94.6149 51.6923 95.4772 51.6923 96.445V119.842C51.6923 121.334 53.0139 122.488 54.4725 122.17C76.6372 117.34 93.5385 92.0153 93.5385 61.5C93.5385 42.4793 102.355 27.06 113.231 27.06C124.107 27.06 132.923 42.4793 132.923 61.5C132.923 80.5207 124.107 95.94 113.231 95.94C110.192 95.94 107.313 94.7359 104.743 92.5856C103.226 91.3165 100.693 91.7599 99.9786 93.6036C97.3877 100.293 94.0123 106.419 90.0017 111.797C89.196 112.877 89.3488 114.414 90.4346 115.213C97.1791 120.173 104.954 123 113.231 123C139.061 123 160 95.4655 160 61.5C160 27.5345 139.061 0 113.231 0C87.4008 0 66.4615 27.5345 66.4615 61.5C66.4615 76.6465 60.8708 89.5093 53.1015 94.1208Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
