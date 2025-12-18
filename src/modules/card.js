export default class Card {
  #visited = false;
  id = crypto.randomUUID();
  constructor(name, url) {
    this.name = name;
    this.url = url;
  }

  isVisited() {
    return this.#visited;
  }

  setVisited() {
    this.#visited = !this.#visited;
  }
}
