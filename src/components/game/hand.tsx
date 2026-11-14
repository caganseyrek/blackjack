import type { ICard } from "@/logic/deck-utils";
import { getHandValue } from "@/logic/game-utils";

import { Card } from "@/components/game/card";

import { cn } from "@/shared/utils";

import type { IBlackjackGameViewState } from "@/types";

export interface IHandProps {
  of: "dealer" | "player";
  gameState: IBlackjackGameViewState;
}

const labelStyles: string =
  "text-hit/70 bg-felt-shadow/80 flex items-center justify-center rounded-[5px] font-semibold";

export function Hand({ of, gameState }: IHandProps) {
  if (gameState.phase === "not_started") {
    return null;
  }
  let value: string;
  if (of === "dealer") {
    const visibleDealerCards = gameState.showDealerCard ? gameState.hands.dealer : gameState.hands.dealer.slice(1);
    value = getHandValue(visibleDealerCards).toString();
  } else {
    value = getHandValue(gameState.hands.player).toString();
  }

  const handToRender: ICard[] = of === "dealer" ? gameState.hands.dealer : gameState.hands.player;

  return (
    <div className={cn("flex items-center justify-center gap-2", of === "dealer" ? "flex-col" : "flex-col-reverse")}>
      <div className="flex h-42 items-start justify-center gap-2 max-sm:justify-start max-sm:overflow-x-auto max-sm:overflow-y-visible">
        {handToRender.map((card, index) => (
          <Card
            key={`${of}-${card.suit}of${card.rank}`}
            isFaceDown={of === "dealer" && index === 0 && !gameState.showDealerCard}
            card={card}
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-1">
        <div className={cn(labelStyles, "px-2 py-1 text-center text-sm uppercase")}>
          {of === "dealer" ? "DEALER" : "PLAYER"}
        </div>

        <div aria-label={`${of}'s hand value: ${value}`} className={cn(labelStyles, "size-7 tabular-nums")}>
          {value}
        </div>
      </div>
    </div>
  );
}
