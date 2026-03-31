import { Rank } from "../enums/Rank";
import { Suit } from "../enums/Suit";
import { Card } from "./Card";

export class CardDeck {
  private deckOfCards: Card[] = [];

  constructor() {
    const suits = Object.values(Suit);
    const ranks = Object.values(Rank);

    for (const suit of suits) {
      for (const rank of ranks) {
        this.deckOfCards.push(new Card(suit, rank));
      }
    }
  }

  shuffle(): void {
    for (let i = this.deckOfCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.deckOfCards[i]!, this.deckOfCards[j]!] = [this.deckOfCards[j]!, this.deckOfCards[i]!];
    }
  }

  dealCard(): Card | undefined {
    return this.deckOfCards.pop();
  }
}