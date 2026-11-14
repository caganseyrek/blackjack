import { useGame } from "@/logic/use-game";

import { Controls } from "@/components/game/controls";
import { Hand } from "@/components/game/hand";
import { HowToPlay } from "@/components/game/how-to-play";
import { Status } from "@/components/game/status";

import { tableBackground } from "@/shared/utils";

export function Homepage() {
  const { gameState, startGame, hit, stand } = useGame();

  return (
    <div className="h-full w-full">
      <div className="bg-header border-border h-15 border-b p-3">
        <HowToPlay />
      </div>

      <section
        className="flex h-[calc(100vh-120px)] w-full flex-col items-center justify-center gap-10 overflow-x-scroll p-10 shadow-[inset_0_0_70px_#071e13]"
        style={{ background: tableBackground }}>
        {gameState.phase === "not_started" ? (
          <div className="text-4xl font-bold tracking-wider uppercase">Blackjack</div>
        ) : (
          <>
            <Hand of="dealer" gameState={gameState} />
            <Status gameState={gameState} />
            <Hand of="player" gameState={gameState} />
          </>
        )}
      </section>

      <div className="bg-header border-border flex h-15 items-center justify-center gap-2 border-t">
        <Controls gameState={gameState} startGame={startGame} hit={hit} stand={stand} />
      </div>
    </div>
  );
}
