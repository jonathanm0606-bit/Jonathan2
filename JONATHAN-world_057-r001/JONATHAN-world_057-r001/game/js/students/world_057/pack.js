// BEGINNER PROJECT: JONATHAN | r001 | engine 2.14.0
// Teacher-supplied starter code; not evidence that the student wrote this code.
// Play first, describe the controls and goal, then prompt and log one asset.
// Keep IDs fixed. Teacher helps with one small explained change at a time.
// manifest = identity; home = room; dialogue = guide; level = game rules.
// STUDENT TEMPLATE: Castle Guard Run. Change the theme and guards to fit your game idea.
// Home coordinates use tiles. Level coordinates and attack reach use pixels.
registerStudentPack({
  "schemaVersion": 1,
  "manifest": {
    "id": "world_057",
    "name": "JONATHAN — Starter Project",
    "author": "Teacher starter for JONATHAN",
    "description": "Defeat the guards, recover a relic and unlock the exit.",
    "iconColor": "red",
    "position": {"x":1088,"y":320},
    "width": 32,
    "height": 32,
    "levelId": "world_057_level",
    "rewardId": "key_world_057"
  },
  "home": {
    "tileSize": 32,
    "width": 20,
    "height": 12,
    "spawnTile": {
      "x": 5,
      "y": 8
    },
    "interactables": [
      {
        "type": "npc",
        "id": "coach",
        "name": "Mechanic",
        "dialogueKey": "mission",
        "tileX": 8,
        "tileY": 8
      },
      {
        "type": "portal",
        "id": "mission",
        "name": "Castle Guard Run",
        "levelId": "world_057_level",
        "tileX": 8,
        "tileY": 4,
        "width": 48,
        "height": 48
      },
      {
        "type": "savePoint",
        "id": "save",
        "name": "Save",
        "tileX": 12,
        "tileY": 8
      },
      {
        "type": "submitPoint",
        "id": "review",
        "name": "Review",
        "tileX": 16,
        "tileY": 8
      },
      {
        "type": "exit",
        "id": "exit",
        "name": "Exit",
        "tileX": 4,
        "tileY": 9,
        "width": 64,
        "height": 32
      }
    ]
  },
  "dialogue": {
    "mission": {
      "speaker": "Home Guide",
      "lines": [
        "HELLO! welcome to Our Town. Get the key, avoid the gaurds, and escape through the Gate.",
        "The Purple square is a portal that leads to the level.",
        "Move with WASD/arrows. Tap J to strike where you face.",
        "Space jumps; it does not attack.",
        "A strike briefly interrupts a guard. Step back while your attack recharges.",
        "Walls and locked doors block attacks. White outline means temporary protection.",
        "R Restarts the Level, enemies and collected items. Escape returns home."
      ]
    }
  },
  "level": {
    "id": "world_057_level",
    "mode": "platformer",
    "name": "Pilot",
    "width": 960,
    "height": 640,
    "spawn": {
      "x": 100,
      "y": 532
    },
    "solids": [
      {
        "x": 0,
        "y": 560,
        "width": 960,
        "height": 80
      },
      {
        "x": 352,
        "y": 516,
        "width": 64,
        "height": 44
      }
    ],
    "hazards": [],
    "collectibles": [
      {
        "id": "gate_key",
        "label": "Gate key",
        "x": 220,
        "y": 532,
        "width": 24,
        "height": 24
      },
      {
        "id": "relic",
        "label": "Lost relic",
        "x": 700,
        "y": 532,
        "width": 24,
        "height": 24
      }
    ],
    "objectives": [
      {
        "id": "find_key",
        "label": "Find the gate key",
        "collect": [
          "gate_key"
        ]
      },
      {
        "id": "recover_relic",
        "label": "Recover the lost relic",
        "collect": [
          "relic"
        ]
      }
    ],
    "doors": [
      {
        "id": "gate",
        "label": "Gate",
        "x": 830,
        "y": 220,
        "width": 25,
        "height": 330,
        "requires": [
          "find_key"
        ]
      }
    ],
    // Both collection objectives AND every enemy wave must be cleared to finish.
    "goal": {
      "x": 880,
      "y": 532,
      "width": 32,
      "height": 28,
      "requires": [
        "find_key",
        "recover_relic"
      ]
    },
    // Optional shared melee module. Tap J to attack; Space still jumps in platformers.
    // Health/damage are whole numbers; cooldown/protection are seconds.
    "combat": {
      "playerHealth": 2,
      "attackDamage": 1,
      "attackReach": 64,
      "attackCooldown": 0.35,
      "invulnerabilitySeconds": 2
    },
    // One encounter first. Extra waves appear after the previous one is cleared.
    // Platformer guards must stand on solid ground; they cannot jump gaps or climb.
    "waves": [
      {
        "enemies": [
          {
            "id": "guard_one",
            "x": 280,
            "y": 532,
            "width": 28,
            "height": 28,
            "health": 2,
            "damage": 1,
            "speed": 50,
            "Color": "Red"
          },
          {
            "id": "guard_two",
            "x": 680,
            "y": 532,
            "width": 28,
            "height": 28,
            "health": 3,
            "damage": 1,
            "speed": 50,
            "Color": "Red"
          }
        ]
      }
    ]
  }
});
<!DOCTYPE html>
<html>
<head>
<title>Epic Game Background</title>
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow: hidden;
  background: #050018;
}

.game {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    #08001f,
    #180044,
    #41005c
  );
}

/* Stars */
.stars {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(white 1px, transparent 2px),
    radial-gradient(#a855f7 1px, transparent 2px);
  background-size: 70px 70px, 110px 110px;
  animation: moveStars 30s linear infinite;
}

@keyframes moveStars {
  from { transform: translateY(0); }
  to { transform: translateY(200px); }
}

/* Glowing moon */
.moon {
  position: absolute;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: #e9d5ff;
  box-shadow: 0 0 40px #c084fc,
              0 0 100px #9333ea;
  top: 15%;
  right: 15%;
}

/* Mountains */
.mountains {
  position: absolute;
  bottom: 100px;
  width: 100%;
  height: 300px;
  background: #16002e;
  clip-path: polygon(
    0 100%, 15% 30%, 30% 80%,
    50% 10%, 70% 75%, 85% 25%,
    100% 80%, 100% 100%
  );
  filter: drop-shadow(0 0 15px #a855f7);
}

/* Ground */
.ground {
  position: absolute;
  bottom: 0;
  height: 110px;
  width: 100%;
  background: linear-gradient(
    #6d28d9,
    #16002e
  );
  border-top: 4px solid #d946ef;
  box-shadow: 0 -10px 35px #c026d3;
}

/* Neon floor lines */
.ground::before {
  content: "";
  position: absolute;
  inset: 10px 0;
  background: repeating-linear-gradient(
    90deg,
    transparent 0 45px,
    #e879f9 46px 48px
  );
  opacity: 0.5;
}

/* Floating particles */
.particle {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #f0abfc;
  box-shadow: 0 0 12px #e879f9;
  animation: float 4s infinite ease-in-out;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-35px); }
}

</style>
</head>

<body>
<div class="game">
  <div class="stars"></div>
  <div class="moon"></div>
  <div class="mountains"></div>
  <div class="ground"></div>

  <div class="particle" style="left:15%;top:60%"></div>
  <div class="particle" style="left:35%;top:45%"></div>
  <div class="particle" style="left:65%;top:55%"></div>
  <div class="particle" style="left:80%;top:70%"></div>
  <div class="particle" style="left:50%;top:35%"></div>
</div>
</body>
</html>