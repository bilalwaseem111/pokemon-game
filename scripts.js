let hp = {
      trainer: 100,
      pokemon1: 100,
      pokemon2: 100
    };

    function updateHPBars() {
      document.getElementById('trainer-hp').style.width = hp.trainer + '%';
      document.getElementById('pokemon1-hp').style.width = hp.pokemon1 + '%';
      document.getElementById('pokemon2-hp').style.width = hp.pokemon2 + '%';
      document.getElementById('pokemon3-hp').style.width = hp.pokemon3 + '%';
    }

    function attackPokemon(target) {
      if (hp[target] <= 0) {
        logMessage(`You already defeated ${target}!`);
        return;
      }

      let damage = Math.floor(Math.random() * 20) + 10;
      hp[target] = Math.max(hp[target] - damage, 0);
      updateHPBars();
      logMessage(`Trainer attacked ${target} for ${damage} damage!`);

      setTimeout(() => {
        if (hp[target] > 0) {
          counterAttack(target);
        } else {
          logMessage(`${target} fainted!`);
        }
      }, 1000);
    }

    function counterAttack(from) {
      let damage = Math.floor(Math.random() * 15) + 5;
      hp.trainer = Math.max(hp.trainer - damage, 0);
      updateHPBars();
      logMessage(`${from} attacked back for ${damage} damage!`);

      if (hp.trainer <= 0) {
        logMessage("Trainer fainted! Game Over.");
      }
    }

    function logMessage(message) {
      const log = document.getElementById("log");
      log.innerText = message;
    }

    updateHPBars();
