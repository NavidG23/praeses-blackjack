import { Card } from "./Card";

export class Hand {
  private cardsInHand: Card[] = [];

  addCard(card: Card): void {
    this.cardsInHand.push(card);
  }

  getCards(): Card[] {
    return this.cardsInHand;
  }

  getHandCount(): number {
    let total = 0;
    let aces = 0;

    for (const card of this.cardsInHand) {
      total += card.getRank();
      if (card.getRank() === 11) {
        aces += 1;
      }
    }

    while (total > 21 && aces > 0) {
      total -= 10;
      aces -= 1;
    }

    return total;
  }

  toString(): string {
    return this.cardsInHand.map(card => card.toString()).join(', ')
  }
}