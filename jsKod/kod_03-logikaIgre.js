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
/// <reference path="kod_02-postavke.js"/>

/**
 * Promjena stanja likova - interakcije
 */
function update_main() {

  if (!GAME.activeWorldMap) return; // Prevent error if activeWorldMap is undefined

  else if (GAME.activeWorldMap.name == "mapa")
    mapa();
  else if (GAME.activeWorldMap.name == "mapa2")
    mapa2();

  GAME.update();

};

function powerupOverload() {
  switch (arguments.length) {
    case 1:
      Postavke.ninja.bonusSpeed = true;
      GameSettings.output("Pokupio si prvi dijamant! Ninja sada brže trči.");
      break;
    case 2:
      Postavke.ninja.bonusJump = true;
      GameSettings.output("Pokupio si drugi dijamant! Ninja sada više skače.");
      break;
    case 3:
      Postavke.ninja.hasDiamond3 = true;
      GameSettings.output("Pokupio si treći dijamant! Sada možeš završiti level.");
      break;
    default:
      break;
  }
}



function mapa() {
  //let ninja = Postavke.ninja;
  if (SENSING.left.active) {
    Postavke.ninja.moveLeft();
  }
  if (SENSING.right.active) {
    Postavke.ninja.moveRight();
  }
  if(SENSING.up.active) {
    Postavke.ninja.jump();
  }
  if (SENSING.keyD.active) {
    if (!Postavke.ninja.puca) {
      Postavke.ninja.puca = true;
      Postavke.ninja.pucaj();
    }
  }
  else {
    Postavke.ninja.puca = false;
  }


  // Skupljanje dijamanata s posebnim efektima
  for (let i = 0; i < Postavke.dijamanti.length; i++) {
    const dijamant = Postavke.dijamanti[i];
    if (dijamant.visible && Postavke.ninja.touching(dijamant)) {
      dijamant.visible = false;
      const pokupio = Postavke.dijamanti.filter(d => d.visible === false).length;
      if (pokupio > 0 && pokupio <= 3) {
        console.log(`Pozivam powerupOverload s ${pokupio} argumenta.`);
        powerupOverload(...new Array(pokupio));
          }
       }
  }
  

  // Spike logika: smanji health i makni spike s mape
  for (let i = 0; i < Postavke.spikes.length; i++) {
    const spike = Postavke.spikes[i];
    if (spike.visible && Postavke.ninja.touching(spike)) {
      if (typeof spike.onTouch === "function") {
        spike.onTouch(Postavke.ninja);
        GameSettings.output(`Ninja je stao na spike! Health: ${Postavke.ninja.health}`);
      }
    }
  }

  // Zaustavi igru ako je health 0
  if (Postavke.ninja.health <= 0) {
    GameSettings.output("Game over! Ninja je izgubio sve zdravlje.");
    btnGame.dispatchEvent(gameOverLose);

    return;
  }

  // Provjera kraja levela - može završiti samo ako ima dijamant3
  if (Postavke.kraj && Postavke.kraj.visible && Postavke.ninja.touching(Postavke.kraj)) {
    if (Postavke.ninja.hasDiamond3) {
      GameSettings.output("Bravo! Završio si level!");
      btnGame.dispatchEvent(levelUp);
    } else {
      GameSettings.output("Ne možeš završiti level bez dijamanta 3!");
    }
  }


}

function mapa2() {
  let ninja = Postavke.ninja;
  if (SENSING.left.active) {
    Postavke.ninja.moveLeft();
  }
  if (SENSING.right.active) {
    Postavke.ninja.moveRight();
  }
  if(SENSING.up.active) {
    Postavke.ninja.jump();
  }
  if (SENSING.keyD.active) {
    if (!Postavke.ninja.puca) {
      Postavke.ninja.puca = true;
      Postavke.ninja.pucaj();
    }
  }
  else {
    Postavke.ninja.puca = false;
  }



  // Skupljanje dijamanata s posebnim efektima
  for (let i = 0; i < Postavke.dijamanti.length; i++) {
    const dijamant = Postavke.dijamanti[i];
    if (dijamant.visible && Postavke.ninja.touching(dijamant)) {
      dijamant.visible = false;
      const pokupio = Postavke.dijamanti.filter(d => d.visible === false).length;
      if (pokupio > 0 && pokupio <= 3) {
        console.log(`Pozivam powerupOverload s ${pokupio} argumenta.`);
        powerupOverload(...new Array(pokupio));
          }
       }
  }

  // Spike logika: smanji health i makni spike s mape
  for (let i = 0; i < Postavke.spikes.length; i++) {
    const spike = Postavke.spikes[i];
    if (spike.visible && Postavke.ninja.touching(spike)) {
      if (typeof spike.onTouch === "function") {
        spike.onTouch(Postavke.ninja);
        GameSettings.output(`Ninja je stao na spike! Health: ${Postavke.ninja.health}`);
      }
    }
  }

  // Zaustavi igru ako je health 0
  if (Postavke.ninja.health <= 0) {
    GameSettings.output("Game over! Ninja je izgubio sve zdravlje.");
    btnGame.dispatchEvent(gameOverLose);

    return;
  }

  // Provjera kraja levela - može završiti samo ako ima dijamant3
  if (Postavke.kraj && Postavke.kraj.visible && Postavke.ninja.touching(Postavke.kraj)) {
    if (Postavke.ninja.hasDiamond3) {
      GameSettings.output("Bravo! Završio si level!");
      btnGame.dispatchEvent(gameOverWin);
    } else {
      GameSettings.output("Ne možeš završiti level bez dijamanta 3!");
    }
  }

  



  for (let i = 0; i < Postavke.neprijatelji.length; i++) {
  const neprijatelj = Postavke.neprijatelji[i];
  if (!neprijatelj.puca && Postavke.neprijatelji.includes(neprijatelj)) {
    neprijatelj.puca = true;

    neprijatelj.timeoutId = setTimeout(() => {
      // Provjeri da li neprijatelj još uvijek postoji i da nije uklonjen
      if (Postavke.neprijatelji.includes(neprijatelj) && neprijatelj.visible) {
        neprijatelj.pucaj();
      }
      neprijatelj.puca = false;
    }, 3000);

  }
}

  // Provjeri za svaki od projektila!
  for (let i = 0; i < Postavke.projektili.length; i++) {
    const p = Postavke.projektili[i];
    for (let j = 0; j < Postavke.neprijatelji.length; j++) {
      const neprijatelj = Postavke.neprijatelji[j];
      neprijatelj.visible = true;
      if (p.touching(neprijatelj)) {        
        p.stop();
        neprijatelj.health -= p.damage;
        if (neprijatelj.health <= 0) {
          // Otkaži timeout prije uklanjanja golema
          if (neprijatelj.timeoutId) {
            clearTimeout(neprijatelj.timeoutId);
          }
          neprijatelj.visible = false;
          Postavke.neprijatelji.splice(j, 1);
          j--;
          GameSettings.output("Pogodio si neprijatelja!");
          break;
        }
      }
    }
  }
  for (let i = 0; i < Postavke.enemyProjektili.length; i++) {
    const p = Postavke.enemyProjektili[i];
    var damage = 50;
    
    if (p.touching(Postavke.ninja) && !p.touched) {
      p.stop();
      p.touched = true;
      Postavke.ninja.health -= damage;
      GameSettings.output("Zadobio si " + damage + " štete! Trenutno zdravlje: " + Postavke.ninja.health);

      if (ninja.health <= 0) {
        GameSettings.output("Kraj igre!");
        ninja.visible = false;
        btnGame.dispatchEvent(gameOverLose);
        return;
      }
    }
  }
}