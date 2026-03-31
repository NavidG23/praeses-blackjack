import { Suit } from "../enums/Suit";
import { Rank } from "../enums/Rank";

export class Card {
  constructor (public suit: Suit, public rank: Rank) {}

  getRank(): number {
    switch (this.rank) {
      case Rank.Jack:
      case Rank.Queen:
      case Rank.King:
        return 10;
      case Rank.Ace:
          return 11;
      default:
        return parseInt(this.rank);
    }
  }

  toString(): string {
    return `${this.rank} of ${this.suit}`;
  }
}