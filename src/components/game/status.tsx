import { PlayingCardsIcon } from "lucide-react";

import { getOutcomeDetails } from "@/logic/game-utils";

import { cn } from "@/shared/utils";

import type { IBlackjackGameViewState } from "@/types";

const wrapperStyles = "flex w-fit items-center justify-center min-h-18 text-nowrap";

interface IStatusProps {
  gameState: IBlackjackGameViewState;
}

export function Status({ gameState }: IStatusProps) {
  // Do not render anything if game isn't started
  if (gameState.phase === "not_started") return null;

  // If game is ended, show the outcome
  if (gameState.phase === "ended") {
    const { outcomeText, outcomeReasonText, outcomeClassNames } = getOutcomeDetails(
      gameState.outcome,
      gameState.outcomeReason,
    );
    return (
      <div className={cn(wrapperStyles, "flex-col gap-4")}>
        <div
          role="status"
          aria-live="polite"
          className={cn("min-w-64 rounded-xl border px-3 py-2 text-center", outcomeClassNames)}>
          <div className="text-lg font-bold tracking-tight">{outcomeText}</div>
          <div className="mt-1 text-sm opacity-80">{outcomeReasonText}</div>
        </div>
      </div>
    );
  }

  // If game is still ongoing, show the remaining cards in the shoe
  return (
    <div className={cn(wrapperStyles, "flex-col")}>
      <div className="bg-header flex w-fit items-center gap-2 rounded-xl px-4 py-3">
        <PlayingCardsIcon className="size-5" />

        <div className="flex items-baseline gap-1">
          <div className="text-xl font-bold text-(--color-ivory) tabular-nums">{gameState.remainingCardCount}</div>
          <div className="text-muted text-sm">of {gameState.deckCount * 52} cards remaining</div>
        </div>
      </div>
    </div>
  );
}
