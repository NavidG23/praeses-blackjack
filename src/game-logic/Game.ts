import { CardDeck } from "./CardDeck";
import { Hand } from "./Hand";
import * as readlineSync from 'readline-sync';

export class Game {
  private cardDeck: CardDeck;
  private playerHand: Hand;
  private dealerHand: Hand;

  constructor() {
    this.cardDeck = new CardDeck();
    this.cardDeck.shuffle();

    this.playerHand = new Hand();
    this.dealerHand = new Hand();
  }

  start(): void {
    this.playerHand.addCard(this.cardDeck.dealCard()!);
    this.dealerHand.addCard(this.cardDeck.dealCard()!);
    this.playerHand.addCard(this.cardDeck.dealCard()!);
    this.dealerHand.addCard(this.cardDeck.dealCard()!);

    console.log('Dealer\'s face-up card: ', this.dealerHand.getCards()[1]?.toString());
    console.log('Your cards: ', this.playerHand.toString());

    this.playerTurn();

    if (this.playerHand.getHandCount() <= 21) {
      this.dealerTurn();
    }
  
    this.showResult();
  }

  private playerTurn(): void {
    while (true) {
      console.log(`Your cards (${this.playerHand.toString()}) - Total: ${this.playerHand.getHandCount()}`);
      const playerMove = readlineSync.question('Hit or Stay? use h or s: ').toLowerCase();

      if (playerMove === 'h') {
        const newCard = this.cardDeck.dealCard();
        if (newCard) {
          this.playerHand.addCard(newCard);
          console.log(`You drew card: ${newCard.toString()}`);
          if (this.playerHand.getHandCount() > 21) {
            console.log(`Bust! Cards are over 21. :'(`);
            break;
          }
        }
      } else if (playerMove === 's') {
        break;
      }
    }
  }

  private dealerTurn(): void {
    console.log(`Dealer hand: ${this.dealerHand.toString()}`);

    while (this.dealerHand.getHandCount() < 17) {
      const newCard = this.cardDeck.dealCard();
      if (newCard){
        this.dealerHand.addCard(newCard);
        console.log(`Dealer drew: ${newCard.toString()}`);
      }
    }

    console.log(`Dealer total: ${this.dealerHand.getHandCount()}`);
  }

  private showResult(): void {
    const playerTotal = this.playerHand.getHandCount();
    const dealerTotal = this.dealerHand.getHandCount();

    console.log(`Final Hands:`);
    console.log(`You (${playerTotal}): ${this.playerHand.toString()}`)
    console.log(`Dealer (${dealerTotal}): ${this.dealerHand.toString()}`)

    if (playerTotal > 21) {
      console.log(`You bust! Dealer wins. :'(`);
    } else if (dealerTotal > 21) {
      console.log('Dealer busts! You win. :D');
    } else if (playerTotal > dealerTotal) {
      console.log('You win! :D');
    } else if (dealerTotal > playerTotal) {
      console.log(`Dealer wins! :'(`);
    } else {
      console.log('Push/tie.');
    }
  }
}