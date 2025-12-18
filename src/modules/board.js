import Card from "./card";

export default class Board {
  score = 0;
  cards = [];
  constructor(number) {
    this.number = number;
  }

  initializeCards(data) {
    this.cards = data.map((card) => new Card(card.name, card.url));
  }
}
