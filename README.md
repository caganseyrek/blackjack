# Blackjack

A browser-based Blackjack game built with React, TypeScript, and Vite.

## Features

- Classic Blackjack gameplay.
- Interactive card-based interface.
- Automated dealer gameplay.
- Card shuffling and deck management.
- Player actions such as Hit and Stand.
- Automatic round outcome detection.
- Win, loss, and push handling.
- Responsive user interface.

## Images

![Game Screen]("/previews/game-screen.png")
![Win Screen]("/previews/win-screen.png")

## Installation

Clone the repository:

```bash
git clone https://github.com/caganseyrek/blackjack
cd path/to/blackjack
```

## Game Rules

Blackjack is a card game where the objective is to achieve a hand value closer to 21 than the dealer's hand, without exceeding 21.

### Card Values

- Number cards (2–10) are worth their face value.
- Face cards (Jack, Queen, and King) are worth 10 points.
- Aces are worth either 1 or 11 points, depending on which value benefits the hand without exceeding 21.

### Gameplay

1. Both the player and the dealer receive two cards.
2. The player's cards are visible, while one of the dealer's cards remains hidden.
3. The player can choose to:
   - **Hit:** Draw another card.
   - **Stand:** Keep the current hand and end their turn.
4. If the player's hand exceeds 21, they 'bust' and lose the round.
5. Once the player stands, the dealer reveals the hidden card and plays according to the dealer's rules.
6. The dealer continues drawing cards until reaching at least 17 or busting.

### Winning and Losing

- **Blackjack:** An initial hand consisting of an Ace and a 10-value card.
- **Win:** The player's hand is closer to 21 than the dealer's without exceeding 21, or the dealer busts.
- **Lose:** The player busts, or the dealer has a better hand without busting.
- **Push:** Both the player and dealer finish with the same hand value.

## Disclaimer

This project was created solely for educational and learning purposes. It serves as a practical exercise in implementing game logic.

It does not promote, encourage, or facilitate gambling. Real-money betting, gambling transactions, or financial rewards are **NOT** involved.

## License

This project is open-source and licensed under [MIT License](https://github.com/caganseyrek/blackjack/blob/main/LICENSE).
