import { Button } from "@/components/base/button";

import type { IUseBlackjackGameReturnType } from "@/types";

export function Controls({ gameState, startGame, hit, stand }: IUseBlackjackGameReturnType) {
  if (gameState.phase === "not_started" || gameState.phase === "ended") {
    return (
      <Button variant="hit" onClick={startGame}>
        {gameState.phase === "not_started" ? "Start Game" : "New Game"}
      </Button>
    );
  }

  return (
    <>
      <Button variant="hit" onClick={hit} className="w-25">
        Hit
      </Button>
      <Button variant="stand" onClick={stand} className="w-25">
        Stand
      </Button>
    </>
  );
}
