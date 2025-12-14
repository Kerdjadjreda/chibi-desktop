window.addEventListener("DOMContentLoaded", async () => {
  console.log("RENDERER READY");

  const path = require("path");
  const { ipcRenderer } = require("electron");

  const img = document.getElementById("character");

  // ==========================================================
  //  CONFIG VISUELLE
  // ==========================================================

  const FOOT_OFFSET_Y = 100; // Pour placer le png sur la barre des tâches
  const MOVE_SPEED = 2;

  let currentCharacter = "alastor";
  let direction = 1; // 1 = droite, -1 = gauche

  function updateSpriteTransform() {
    const flip = direction === 1 ? -1 : 1;
    img.style.transform = `translateY(${FOOT_OFFSET_Y}px) scaleX(${flip})`;
    img.style.transition = "transform 0.15s linear";
  }

  // ==========================================================
  //  CONFIG PERSONNAGES
  // ==========================================================

  const characters = {

    alastor: {
      Idle:   { folder: "01-Idle_",   base: "2D_ALASTOR__Idle_",   frames: 7, speed: 120 },
      Run:    { folder: "02-Run_",    base: "2D_ALASTOR__Run_",    frames: 12, speed: 80  },
      Attack: { folder: "03-Attack_", base: "2D_ALASTOR__Attack_", frames: 8, speed: 80  },
      Jump:   { folder: "04-Jump_",   base: "2D_ALASTOR__Jump_",   frames: 5, speed: 150 }
    },

    vox: {
      Idle:   { folder: "01-Idle_",   base: "2D_VOX__Idle_",   frames: 22, speed: 120 },
      Run:    { folder: "02-Run_",    base: "2D_VOX__Run_",    frames: 12, speed: 80  },
      Attack: { folder: "03-Attack_", base: "2D_VOX__Attack_", frames: 8, speed: 80  },
      Jump:   { folder: "04-Jump_",   base: "2D_VOX__Jump_",   frames: 9, speed: 150 }
    },

    link: {
      Idle:   { folder: "01-Idle_",   base: "2D_LINK__Idle_",   frames: 19, speed: 120 },
      Run:    { folder: "02-Run_",    base: "2D_LINK__Run_",    frames: 9, speed: 80  },
      Attack: { folder: "03-Attack_", base: "2D_LINK__Attack_", frames: 8, speed: 80  },
      Jump:   { folder: "04-Jump_",   base: "2D_LINK__Jump_",   frames: 9, speed: 150 }
    },

    hornet: {
      Idle:   { folder: "01-Idle_",   base: "2D_HORNET__Idle_",   frames: 16, speed: 120 },
      Run:    { folder: "02-Run_",    base: "2D_HORNET__Run_",    frames: 6, speed: 80  },
      Attack: { folder: "03-Attack_", base: "2D_HORNET__Attack_", frames: 14, speed: 80  },
      Jump:   { folder: "04-Jump_",   base: "2D_HORNET__Jump_",   frames: 10, speed: 150 }
    }
  };

  function getAssetsPath() {
    return path.join(
      __dirname,
      "assets",
      "characters",
      currentCharacter
    );
  }

  function loadFrames(anim) {
    const frames = [];
    const info = characters[currentCharacter][anim];

    for (let i = 0; i < info.frames; i++) {
      const n = String(i).padStart(3, "0");
      const imgPath = path.join(
        getAssetsPath(),
        info.folder,
        `${info.base}${n}.png`
      );
      frames.push(`file://${imgPath.replace(/\\/g, "/")}`);
    }

    return frames;
  }

  // ==========================================================
  //  ANIMATION 
  // ==========================================================

  let animInterval = null;

  function playAnimation(anim, loop = true, onEnd = null) {
    clearInterval(animInterval);

    const frames = loadFrames(anim);
    let i = 0;

    animInterval = setInterval(() => {
      img.src = frames[i];
      updateSpriteTransform();
      i++;

      if (i >= frames.length) {
        if (loop) {
          i = 0;
        } else {
          clearInterval(animInterval);
          animInterval = null;
          if (onEnd) onEnd();
        }
      }
    }, characters[currentCharacter][anim].speed);
  }

  // ==========================================================
  //  MOUVEMENT (IPC)
  // ==========================================================

  let moveInterval = null;

  async function startMoving() {
    if (moveInterval) return;

    playAnimation("Run", true);

    moveInterval = setInterval(async () => {
      const pos = await ipcRenderer.invoke("get-window-bounds");
      let x = pos.x + MOVE_SPEED * direction;

      const screenW = window.screen.width;

      if (x <= 0) {
        direction = 1;
        x = 0;
      }

      if (x + pos.width >= screenW) {
        direction = -1;
        x = screenW - pos.width;
      }

      updateSpriteTransform();
      ipcRenderer.send("move-window", x, pos.y);

    }, 30);
  }

  function stopMoving() {
    if (moveInterval) {
      clearInterval(moveInterval);
      moveInterval = null;
    }
  }

  // ==========================================================
  //  IA / COMPORTEMENT
  // ==========================================================

  function think() {
    stopMoving();

    const r = Math.random();

    if (r < 0.4) {
      startMoving();
    }
    else if (r < 0.6) {
      playAnimation("Idle", true);
    }
    else if (r < 0.8) {
      playAnimation("Attack", false, () => {
        playAnimation("Idle", true);
      });
    }
    else {
      playAnimation("Jump", false, () => {
        playAnimation("Idle", true);
      });
    }
  }

  // ==========================================================
  //  SWITCH PERSONNAGE
  // ==========================================================

  function switchCharacter(name) {
    if (!characters[name]) return;

    stopMoving();
    clearInterval(animInterval);

    currentCharacter = name;

    img.src = loadFrames("Idle")[0];
    playAnimation("Idle", true);
    updateSpriteTransform();
  }
window.switchCharacter = switchCharacter;
  // ==========================================================
  //  UI PANEL
  // ==========================================================

  document.querySelectorAll("#character-panel button").forEach(btn => {
    btn.addEventListener("click", () => {
      switchCharacter(btn.dataset.char);
    });
  });

  // ==========================================================
  //  DÉMARRAGE
  // ==========================================================

  img.src = loadFrames("Idle")[0];
  playAnimation("Idle", true);
  updateSpriteTransform();

  setInterval(() => {
    think();
  }, 2000 + Math.random() * 2000);

});

const { ipcRenderer } = require("electron");

ipcRenderer.on("chibi-command", (event, action, value) => {
  console.log("[CHIBI CMD]", action, value);

  if (action === "switchCharacter") {
    switchCharacter(value);
  }
});
