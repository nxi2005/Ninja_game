//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion
/// <reference path="kod_01-likovi.js"/>

// što će se pokrenuti kad se klikne button Setup:
const btnGame = document.getElementById("btnGame");
btnGame.addEventListener("gameover", kraj);
btnGame.addEventListener("levelup", setupGame2);

const gameOverEvent = new Event("gameover");
const gameOverWin = new CustomEvent("gameover", {
  detail: { win: true }
})
const gameOverLose = new CustomEvent("gameover", {
  detail: { win: false }
});

const levelUp = new Event("levelup");

function kraj(ev){
  console.log("Kraj igre", ev);
  btnStop_click();
}

let btnSetupGame = document.getElementById("btnSetupGame");
btnSetupGame.addEventListener("click", setup);

function setup() {

  GAME.clearSprites();

  let odabrana = GAME.activeWorldMap.name;
  GameSettings.output(odabrana);

  switch (odabrana) {
    case "mapa":
      setupGame();
      break;
    case "mapa2":
      setupGame2();
      break;

    default:
      throw "Ne postoji setup za " + GAME.activeWorldMap.name;
      break;
  }

  render_main();
}

/* LEVELS */
function setupVjezbe10() {
  GAME.clearSprites();

  GAME.activeWorldMap.setCollisions("platforme");

  Postavke.racoon = new Racoon(GAME.getSpriteLayer("racoon"));
  GAME.addSprite(Postavke.racoon);

  Postavke.kutija = new Item(GAME.getSpriteLayer("kutija"));
  Postavke.kutija.visible = true;
  GAME.addSprite(Postavke.kutija);

  Postavke.projektil = new Projektil(GAME.getSpriteLayer("projektil"));
  GAME.addSprite(Postavke.projektil);
}

function setupVjezbe9() {

  GAME.clearSprites();

  GAME.activeWorldMap.setCollisions("platforme");

  GameSettings.output("test");
  GameSettings.output("test2" ,true);

}

function setupGame() {
  GAME.clearSprites();
  GAME.activeWorldMap.setCollisions("platforma");

  // Dodaj Ninju
  Postavke.ninja = new Ninja(GAME.getSpriteLayer("lik"));
  Postavke.ninja.bonusSpeed = false;
  Postavke.ninja.bonusJump = false;
  Postavke.ninja.hasDiamond3 = false;
  Postavke.ninja.velocity_x = 0;
  Postavke.ninja.velocity_y = 0;
  Postavke.ninja.jumping = false;
  Postavke.ninja.visible = true;
  GAME.addSprite(Postavke.ninja);

  Postavke.projektil1 = new Projektil(GAME.getSpriteLayer("projektil"));
  GAME.addSprite(Postavke.projektil1);

  // Dodaj dijamante
  Postavke.dijamanti = [];
  for (let i = 1; i <= 3; i++) {
    let layer = GAME.getSpriteLayer("dijamant" + i);
    if (!layer) {
      console.warn("Layer 'dijamant" + i + "' ne postoji! Provjeri naziv u Tiled mapi.");
      continue; // preskoči ako layer ne postoji
    }
    let dijamant = new Collectable(GAME.getSpriteLayer("dijamant" + i));
    dijamant.visible = true;
    GAME.addSprite(dijamant);
    Postavke.dijamanti.push(dijamant);
  }

  //Dodaj spikes
  Postavke.spikes = []; // <--- OBRISI stare šiljke prije dodavanja novih

  for (let i = 1; i <=6; i++) {
    let layer = GAME.getSpriteLayer("siljak" + i);
    if (!layer) {
      console.warn("Layer 'siljak" + i + "' ne postoji! Provjeri naziv u Tiled mapi.");
      continue; // preskoči ako layer ne postoji
    }
    let spike = new Spike(GAME.getSpriteLayer("siljak" + i));
    spike.visible = true;
    GAME.addSprite(spike);
    Postavke.spikes.push(spike);
  }


  // Dodaj kraj levela
  let krajLayer = GAME.getSpriteLayer("kraj");
  if (krajLayer) {
    let kraj = new Collectable(krajLayer);
    kraj.visible = true;
    GAME.addSprite(kraj);
    Postavke.kraj = kraj;
  } else {
    Postavke.kraj = null;
  }

}

function setupGame2() {
  GAME.setActiveWorldMap("mapa2");
  btnStop_click();
  alert("Novi level");
  btnStart_click();

  GAME.clearSprites();
  GAME.activeWorldMap.setCollisions("platforma");

  Postavke.ninja = new Ninja(GAME.getSpriteLayer("lik"));
  Postavke.ninja.bonusSpeed = false;
  Postavke.ninja.bonusJump = false;
  Postavke.ninja.hasDiamond3 = false;
  Postavke.ninja.velocity_x = 0;
  Postavke.ninja.velocity_y = 0;
  Postavke.ninja.jumping = false;
  Postavke.ninja.visible = true;
  GAME.addSprite(Postavke.ninja);

  Postavke.projektil1 = new Projektil(GAME.getSpriteLayer("projektil"));
  GAME.addSprite(Postavke.projektil1);

  // Dodaj dijamante
  Postavke.dijamanti = [];
  for (let i = 1; i <= 3; i++) {
    let layer = GAME.getSpriteLayer("dijamant" + i);
    if (!layer) {
      console.warn("Layer 'dijamant" + i + "' ne postoji! Provjeri naziv u Tiled mapi.");
      continue;
    }
    let dijamant = new Collectable(GAME.getSpriteLayer("dijamant" + i));
    dijamant.visible = true;
    GAME.addSprite(dijamant);
    Postavke.dijamanti.push(dijamant);
  }

  // Dodaj spikes
  Postavke.spikes = [];
  for (let i = 1; i <= 9; i++) {
    let layer = GAME.getSpriteLayer("siljak" + i);
    if (!layer) {
      console.warn("Layer 'siljak" + i + "' ne postoji! Provjeri naziv u Tiled mapi.");
      continue;
    }
    let spike = new Spike(GAME.getSpriteLayer("siljak" + i));
    spike.visible = true;
    GAME.addSprite(spike);
    Postavke.spikes.push(spike);
  }

  // Dodaj kraj levela
  let krajLayer = GAME.getSpriteLayer("kraj");
  if (krajLayer) {
    let kraj = new Collectable(krajLayer);
    kraj.visible = true;
    GAME.addSprite(kraj);
    Postavke.kraj = kraj;
  } else {
    Postavke.kraj = null;
  }

  // Dodaj neprijatelje
  Postavke.neprijatelji = [];
  let neprijateljLayer = GAME.getSpriteLayer("neprijatelj");
  let neprijatelj1=new Neprijatelj(neprijateljLayer);
  neprijatelj1.visible = true;
  Postavke.neprijatelji.push(neprijatelj1);
  neprijatelj1.x=1 * 64; neprijatelj1.y=11 * 64;
  GAME.addSprite(neprijatelj1);

  let neprijateljLayer2=Object.assign({},neprijateljLayer);
  let neprijatelj2 = new Neprijatelj(neprijateljLayer2);
  neprijatelj2.visible = true;
  Postavke.neprijatelji.push(neprijatelj2);
  neprijatelj2.x=4 * 64; neprijatelj2.y=9 * 64;
  neprijatelj2.direction=270;
  GAME.addSprite(neprijatelj2);

  let neprijateljLayer3=Object.assign({},neprijateljLayer);
  let neprijatelj3 = new Neprijatelj(neprijateljLayer3);
  neprijatelj3.visible = true;
  Postavke.neprijatelji.push(neprijatelj3);
  neprijatelj3.x=5 * 64; neprijatelj3.y=5 * 64;
  neprijatelj3.direction=270;
  GAME.addSprite(neprijatelj3);

  let neprijateljLayer4=Object.assign({},neprijateljLayer);
  let neprijatelj4 = new Neprijatelj(neprijateljLayer4);
  neprijatelj4.visible = true;
  Postavke.neprijatelji.push(neprijatelj4);
  neprijatelj4.x=23 * 64; neprijatelj4.y=2* 64;
  GAME.addSprite(neprijatelj4);


}