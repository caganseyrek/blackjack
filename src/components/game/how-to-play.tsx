import { BadgeQuestionMarkIcon } from "lucide-react";

import { Button } from "@/components/base/button";
import { Dialog } from "@/components/base/dialog";

export function HowToPlay() {
  return (
    <Dialog
      trigger={{
        buttonElement: (
          <Button className="gap-1.5">
            <BadgeQuestionMarkIcon className="size-5" /> How to Play
          </Button>
        ),
      }}
      dialogTitle="Blackjack Rules"
      content={{
        classNames:
          "space-y-5 text-gray-300 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mb-1 [&_ul]:list-disc [&_ul]:pl-6",
        element: (
          <>
            <section>
              <h2>Objective</h2>
              <p>
                The goal of Blackjack is to get a hand with a higher total than the dealer's without exceeding 21
                points. Going over 21 is called <strong className="font-semibold text-white">busting</strong>. If you
                bust, you immediately lose the round.
              </p>
            </section>

            <section>
              <h2>Card Values</h2>
              <ul>
                <li>
                  Cards numbered 2 through 10 are worth their face value. For example, the 2 of Hearts is worth 2
                  points.
                </li>
                <li>Jacks, Queens, and Kings are worth 10 points each.</li>
                <li>
                  Aces are worth either 1 or 11 points, depending on which value benefits the hand without exceeding 21.
                </li>
              </ul>

              <div className="border-border bg-shoe-track mt-2 rounded-lg border px-4 py-3">
                <p className="mb-2 text-sm font-semibold tracking-wider text-white uppercase">Example</p>
                <p className="leading-relaxed">
                  An Ace and a 6 have a total of 17. If you draw a 9, the Ace counts as 1 instead of 11, giving you a
                  total of 16 rather than 26.
                </p>
              </div>
            </section>

            <section>
              <h2>How a Round Begins</h2>

              <ul>
                <li>
                  At the beginning of each round, the dealer deals two cards to the player and two cards to themselves.
                </li>
                <li>
                  The player receives both cards face-up. The dealer receives one card face-up and one card face-down.
                  The dealer's face-down card remains hidden until the player's turn ends.
                </li>
                <li>In Blackjack, each player competes against the dealer, not against the other players.</li>
              </ul>
            </section>

            <section>
              <h2>Your Turn</h2>
              <p>During your turn, you can choose between two actions:</p>

              <div className="my-2 grid gap-3 sm:grid-cols-2">
                <div className="border-border bg-shoe-track rounded-lg border px-4 py-3">
                  <p className="mb-2 text-sm font-semibold tracking-wider text-white uppercase">Hit</p>
                  <p className="leading-relaxed">
                    Draw another card to increase your hand's total. You can hit multiple times, but if your total
                    exceeds 21, you bust and immediately lose the round.
                  </p>
                </div>

                <div className="border-border bg-shoe-track rounded-lg border px-4 py-3">
                  <p className="mb-2 text-sm font-semibold tracking-wider text-white uppercase">Stand</p>
                  <p className="leading-relaxed">
                    Keep your current hand and end your turn. You cannot draw any more cards during that round.
                  </p>
                </div>
              </div>

              <p>If your hand reaches exactly 21, your turn ends automatically.</p>
            </section>

            <section>
              <h2>The Dealer's Turn</h2>
              <p>
                After your turn ends, the dealer reveals their face-down card. If the dealer's total is 16 or less, they
                must draw another card. They continue drawing until their total reaches at least 17.
              </p>
              <p>If the dealer exceeds 21, they bust, and you win the round unless you have already busted.</p>
            </section>

            <section>
              <h2>Determining the Winner</h2>
              <p>Once the dealer finishes their turn, the hands are compared:</p>

              <ul>
                <li>
                  <span className="font-bold text-white">Player wins:</span> Your total is higher than the dealer's
                  without exceeding 21.
                </li>
                <li>
                  <span className="font-bold text-white">Dealer wins:</span> The dealer's total is higher than yours, or
                  you bust.
                </li>
                <li>
                  <span className="font-bold text-white">Tie (Push):</span> Both hands have the same total, so neither
                  side wins.
                </li>
                <li>
                  <span className="font-bold text-white">Natural Blackjack:</span> A natural Blackjack is an initial
                  hand consisting of an Ace and a 10-value card. It beats an ordinary hand totaling 21. If both the
                  player and the dealer have a natural Blackjack, the round is a tie.
                </li>
              </ul>
            </section>
          </>
        ),
      }}
    />
  );
}
