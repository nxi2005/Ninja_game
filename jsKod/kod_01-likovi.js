//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion

class Animal extends Sprite {
  constructor(x, y, layer) {
    super(x + 4, y + 4, 64 - 8, 64 - 8);
    if (this.constructor === Animal) {
      throw new Error("Animal je apstraktna klasa i ne može se instancirati.");
    }

    this.frame_sets = {};

    this.layer = layer;
    this.visible = true;

  }

  jump(h = 45) {

    if (!this.jumping) {
      this.jumping = true;
      this.velocity_y -= h;
    }
  }

}

class Racoon extends Animal {
  constructor(layer) {
    super(0, 0, layer);

    this.frame_sets = {
      "up": [182],
      "walk-up": [181,182,183,184],
      "right": [1],
      "walk-right": [2, 3, 4, 5, 6, 7, 8],
      "down": [182],
      "walk-down": [181,182,183,184],
      "left": [11],
      "walk-left": [12, 13, 14, 15, 16, 17, 18]
    };

    this.okvir = true;
    this.puca = false;

    //! postaviti smjer glavnog lika
    this.direction = 90;
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 2; 
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 2; 
  }

  pucaj() {
    let p = new Projektil(GAME.getSpriteLayer("projektil"));
    GAME.addSprite(p);
    p.rbr = Postavke.projektili.length;
    Postavke.projektili.push(p);
    // postavi na poziciju i smjer trenutnog lika
    p.x = this.x;
    p.y = this.y + this.height / 2 - p.height / 2; // spusti projektil na sredinu lika
    p.direction = this.direction;
    p.put = 0;
    p.visible = true;
    p.move = true;
  }

}

class Ninja extends Animal {
  constructor(layer) {
    super(1, 960, layer);
    this.health = 150;
    this.points=0;
    this.frame_sets = {
      "up": [181,182,183,184],
      "walk-up": [181,182,183,184],
      "right": [1],
      "walk-right": [1, 2, 3, 4, 5, 6,],
      "down": [181,182,183,184],
      "walk-down": [181,182,183,184],
      "left": [11],
      "walk-left": [61, 62, 63, 64, 65, 66]
    };

    this.okvir = false;
    this.puca = false;
    this.direction = 90;

    // Dodano za bonuse
    this.bonusSpeed = false;
    this.bonusJump = false;
    this.hasDiamond3 = false;
  }

  moveRight() {
    this.direction = 90;
    if (this.bonusSpeed) {
      this.velocity_x += 4; // brže kretanje s bonusom
    } else {
      this.velocity_x += 1.5;
    }
  }

  moveLeft() {
    this.direction = 270;
    if (this.bonusSpeed) {
      this.velocity_x -= 4;
    } else {
      this.velocity_x -= 1.5;
    }
  }

  jump(h = 55) {
    if (!this.jumping) {
      this.jumping = true;
      if (this.bonusJump) {
        this.velocity_y -= 130; // puno više skače s bonusom
      } else {
        this.velocity_y -= h;
      }
    }
  }

  pucaj() {
    let p = new Projektil(GAME.getSpriteLayer("projektil"));
    GAME.addSprite(p);
    p.rbr = Postavke.projektili.length;
    Postavke.projektili.push(p);
    // postavi na poziciju i smjer trenutnog lika
    p.x = this.x;
    p.y = this.y + this.height / 2 - p.height / 6; // spusti projektil na sredinu lika
    p.direction = this.direction;
    p.put = 0;
    p.visible = true;
    p.move = true;
  }

}

class Collectable extends Item {
  constructor(layer) {
    if (typeof layer !== "object" || typeof layer.name !== "string") {
      throw new Error("Collectable: 'layer' nije ispravan Layer objekt!");
    }
    super(layer);
    this.y=layer.y-layer.height;
    this.frame_sets = {
      "down": [1],
      "walk-down": [1],
      "left": [1],
      "walk-left": [1],
      "right": [1],
      "walk-right": [1],
      "up": [1],
      "walk-up": [1]
    };
    this.layer = layer;
    this.visible = true;
  }

  // Onemogući gravitaciju i pomicanje
  updatePosition() {
    // Collectable ne smije padati!
  }

  getType() {
    return this.constructor.name;
  }

}

class Projektil extends Item {
  #put;  
  constructor(layer) {
    super(layer);
    this.visible = false;
    this.put = 0;
    this.move = true;
    this.damage = 100;

    this._collidedPlatform = "";
  }

  // potrebno je definirati svojstvo kako bi se točno znalo u kojem trenutku dira neku platformu
  get collidedPlatform() {
    return this._collidedPlatform;
  }
  set collidedPlatform(v) {
    // ako dira platformu, onda string nije prazan već se radi o strani s koje je dira
    if (v != "") {
      // zaustavi projektil
      this.stop();
    }

    this._collidedPlatform = v;
  }

  get put() {
    return this.#put;
  }
  set put(v) {
    if (v >= 200) {
      this.#put = 0;
      this.stop(); //zaustavlja projektil
    }
    else {
      this.#put = v;
    }
  }

  updatePosition() {
    if (this.move) {

      // ovo mora biti prije promjene x-a kako bi se ponašalo "normalno"
      // kod dodira s platformom (update old_x i old_y)
      //super.updatePosition();

      // kretanje projektila po posebnim pravilima
      if (this.direction == 90) {
        this.x += 5; // ide desno
        this.put += 5; // povećava put
      }
      else {
        this.x -= 5; // ide lijevo
        this.put += 5; // povećava put
      }

    }
  }

  stop() {
    this.visible = false;
    this.move = false;

    // popis svih likova u mapi
    let sprites = GAME.activeWorldMap.sprites;

    // izbaci onog koji staje (tako da se više ne crta)
    for (let i = sprites.length - 1; i >= 0; i--) {
      if (sprites[i] === this) {
        sprites.splice(i, 1); // brisanje i-tog elementa        

        Postavke.ukloniProjektil(this);

        break;
      }
    }

  }
}

class Spike extends Collectable {
  constructor(layer) {
    super(layer);
    this.damage = 75;
  }
  onTouch(lik) {
    if (typeof lik.health === "number") {
      lik.health -= this.damage;
      if (lik.health < 0) lik.health = 0;
    }
    this.visible = false;
  }
}

class Neprijatelj extends Animal {

  constructor(layer) {
    super(0, 0, layer);
    this.visible = true;
    this.health = 100; // zdravlje neprijatelja
    this.okvir = false;
    this.puca = false;
    this.direction = 90; // inicijalni smjer
    this.health = 100; // zdravlje neprijatelja
    this.damage=75;
    this.frame_sets = {
      "up": [9],
      "walk-up": [9],
      "right": [9],
      "walk-right": [9],
      "down": [9],
      "walk-down": [9],
      "left": [10],
      "walk-left": [9]
    };

    this.velocity_x = 0; 
    this.velocity_y = 0; 
  }

  pucaj() {
    let p = new Projektil(GAME.getSpriteLayer("projektil"));
    GAME.addSprite(p);
    p.rbr = Postavke.enemyProjektili.length;
    Postavke.enemyProjektili.push(p);
    // postavi na poziciju i smjer trenutnog lika
    p.x = this.x;
    p.y = this.y + this.height / 2 - p.height / 6; // spusti projektil na sredinu lika
    p.direction = this.direction;
    p.put = 0;
    p.visible = true;
    p.move = true;
  }
}
