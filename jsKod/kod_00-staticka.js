class Postavke {

  constructor() {
    if (this instanceof Postavke) {
      throw new Error("Statička klasa nema instance!");
    }
  }

  /** @type {Racoon} */
  static racoon;

  /** @type {Ninja} */
  static ninja; // <-- dodano
  static neprijatelji = []; 

  /** @type {Coin} */
  static coin;

  /** @type {Projektil} */
  static projektil;

    /** @type {Item} */
    static kutija;

  /** @type {Collectable[]} */
  static dijamanti = [];
  static spikes = [];

  /** @type {Collectable} */
  static kraj;

  static random(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  static projektili = [];
  static enemyProjektili = [];

  static dno = 9 * 64;

  static neprijatelji = []; // Dodano: lista neprijatelja

  static ukloniProjektil(p){
    for (let i = Postavke.projektili.length - 1; i >= 0; i--) {
      if (Postavke.projektili[i] === p) {
        Postavke.projektili.splice(i, 1); // brisanje i-tog elementa       
        break; 
      }
    }

    for (let i = Postavke.enemyProjektili.length - 1; i >= 0; i--) {
      if (Postavke.enemyProjektili[i] === p) {
        Postavke.enemyProjektili.splice(i, 1); // brisanje i-tog elementa       
        break; 
      }
    }
  }

}