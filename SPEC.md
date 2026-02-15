# Space Shooter - Specifiche di Progetto

## Panoramica
Retro 2D space shooter verticale (top-down) in HTML5 Canvas + JavaScript vanilla.
3 livelli con difficoltà crescente, boss a fine di ogni livello. Durata stimata: 15-20 minuti.

---

## Requisiti Generali

### Tecnologia
- HTML5 Canvas + JS vanilla, zero dipendenze esterne
- Un singolo `index.html` come entry point
- Struttura modulare JS (file separati per player, nemici, ecc.)
- Target: 60 FPS, risoluzione canvas 480x640

### Controlli
- **Frecce direzionali** o **WASD**: movimento nave (4 direzioni)
- **Spazio**: sparo
- **P**: pausa
- **Enter**: conferma nei menu

### Game Loop
1. Schermata titolo (title screen)
2. Livello 1 → Boss 1
3. Livello 2 → Boss 2
4. Livello 3 → Boss 3
5. Schermata finale (vittoria / game over)

### Meccaniche Core
- **Vite**: il giocatore ha 3 vite
- **Score**: punti per ogni nemico distrutto (small=100, medium=250, big=500, boss=2000)
- **Power-up**: appaiono casualmente alla distruzione dei nemici
  - Blu: weapon upgrade (doppio laser → triplo laser)
  - Rosso: shield temporaneo (assorbe 1 colpo)
- **Collisioni**: hitbox rettangolari semplificati
- **Difficoltà crescente**: ogni livello aumenta velocità nemici, frequenza spawn e proiettili nemici

---

## Asset Utilizzati

### Nave Giocatore
| Asset | File | Uso |
|-------|------|-----|
| Player ship | [sprites/ship.png](assets/sprites/ship.png) | Spritesheet ~10 frame, animazione idle/thrust |

### Proiettili
| Asset | File | Uso |
|-------|------|-----|
| Laser bolts | [sprites/laser-bolts.png](assets/sprites/laser-bolts.png) | 4 varianti: blu per il player, rosa per i nemici |
| Fireball | [sprites/fireball.png](assets/sprites/fireball.png) | 4 frame animati, proiettile del boss |

### Nemici
| Asset | File | Uso |
|-------|------|-----|
| Enemy small | [sprites/enemy-small.png](assets/sprites/enemy-small.png) | 2 frame, nemico base veloce |
| Enemy medium | [sprites/enemy-medium.png](assets/sprites/enemy-medium.png) | 2 frame, nemico intermedio |
| Enemy big | [sprites/enemy-big.png](assets/sprites/enemy-big.png) | 2 frame, nemico tank |

### Boss
| Asset | File | Uso |
|-------|------|-----|
| Boss | [sprites/boss.png](assets/sprites/boss.png) | 5 frame con danno progressivo, boss di fine livello |
| Boss thrust | [sprites/boss-thrust.png](assets/sprites/boss-thrust.png) | 4 frame, fiamma propulsore del boss |

### Esplosioni
| Asset | File | Uso |
|-------|------|-----|
| Explosion (small) | [sprites/explosion.png](assets/sprites/explosion.png) | 5 frame, per nemici piccoli |
| Explosion (big) | [sprites/explosion-big.png](assets/sprites/explosion-big.png) | 7 frame, per nemici medi |
| Explosion (large) | [sprites/explosion-large.png](assets/sprites/explosion-large.png) | 7 frame, per nemici grandi |
| Explosion (boss) | [sprites/explosion-boss.png](assets/sprites/explosion-boss.png) | 7 frame, per la morte del boss |

### Power-up
| Asset | File | Uso |
|-------|------|-----|
| Power-ups | [sprites/power-up.png](assets/sprites/power-up.png) | 4 frame: blu (weapon) e rosso (shield) |

### Sfondi (5 layer parallax)
| Asset | File | Uso |
|-------|------|-----|
| Background | [backgrounds/parallax-space-backgound.png](assets/backgrounds/parallax-space-backgound.png) | Layer 0: nebulosa viola, scroll lentissimo |
| Stars | [backgrounds/parallax-space-stars.png](assets/backgrounds/parallax-space-stars.png) | Layer 1: stelle, scroll lento |
| Far planets | [backgrounds/parallax-space-far-planets.png](assets/backgrounds/parallax-space-far-planets.png) | Layer 2: pianeti distanti, scroll medio |
| Big planet | [backgrounds/parallax-space-big-planet.png](assets/backgrounds/parallax-space-big-planet.png) | Layer 3: pianeta grande, scroll medio-veloce |
| Ring planet | [backgrounds/parallax-space-ring-planet.png](assets/backgrounds/parallax-space-ring-planet.png) | Layer 4: pianeta con anello, scroll veloce |

### Audio
| Asset | File | Uso |
|-------|------|-----|
| Title music | [music/title.wav](assets/music/title.wav) | Schermata titolo |
| Level 1 music | [music/level1.wav](assets/music/level1.wav) | Musica livello 1 |
| Level 2 music | [music/level2.wav](assets/music/level2.wav) | Musica livello 2 |
| Level 3 music | [music/level3.wav](assets/music/level3.wav) | Musica livello 3 |
| Ending music | [music/ending.wav](assets/music/ending.wav) | Schermata vittoria/fine |
| SFX explosion | [sounds/explosion.wav](assets/sounds/explosion.wav) | Quando un nemico esplode |
| SFX hit | [sounds/hit.wav](assets/sounds/hit.wav) | Quando un proiettile colpisce |
| SFX player death | [sounds/player-death.wav](assets/sounds/player-death.wav) | Quando il giocatore muore |
| SFX powerup | [sounds/powerup.wav](assets/sounds/powerup.wav) | Quando si raccoglie un power-up |

---

## Milestone 1 — "First Flight" (Giocabile)

**Obiettivo:** Un livello giocabile con le meccaniche fondamentali.

### Deliverable
- [x] Struttura progetto (index.html, game loop, canvas 480x640)
- [x] Sfondo parallax scrolling verticale (5 layer)
- [x] Nave giocatore con movimento (frecce/WASD) e sparo (spazio)
- [x] Proiettili player (laser blu)
- [x] Nemici small che spawnano dall'alto in wave semplici (moto rettilineo)
- [x] Collisioni: proiettili→nemici, nemici→player
- [x] Esplosione alla morte dei nemici
- [x] Sistema vite (3 vite, respawn dopo morte)
- [x] Score counter (UI in alto)
- [x] Game over screen con score finale

### Cosa si può fare alla fine della M1
Il giocatore può muovere la nave, sparare, distruggere nemici e vedere il proprio punteggio. Le wave sono infinite (survival) finché non si completano le feature dei livelli.

---

## Milestone 2 — "Full Arsenal" (Giocabile)

**Obiettivo:** Sistema completo di nemici, power-up e boss fight.

### Deliverable
- [x] Nemici medium e big con pattern di movimento diversi (zigzag, discesa a S)
- [x] Proiettili nemici (laser rosa) — i nemici medium e big sparano
- [x] Power-up drop alla morte dei nemici (probabilità 15%)
  - Blu: weapon upgrade (singolo → doppio → triplo laser)
  - Rosso: shield (assorbe 1 colpo, effetto visivo)
- [x] Boss fight: boss con spritesheet di danno progressivo (5 fasi HP)
  - Boss spara fireball
  - Propulsore animato (boss-thrust)
  - Esplosione boss dedicata alla sconfitta
- [x] Sistema livelli: Livello 1 = wave di nemici → Boss 1
- [x] Audio: musica livello 1 + SFX (sparo, esplosione, hit, powerup, morte)
- [x] Pausa (tasto P)

### Cosa si può fare alla fine della M2
Un livello completo dall'inizio alla boss fight, con audio, power-up e feedback sonoro/visivo completo.

---

## Milestone 3 — "Final Frontier" (Gioco Completo)

**Obiettivo:** Gioco completo con 3 livelli, progressione e polish.

### Deliverable
- [x] Livello 2: wave più aggressive, nemici più veloci, mix di small/medium/big
- [x] Livello 3: wave finali, massima difficoltà, tutti i tipi di nemici
- [x] Boss scaling: ogni boss ha più HP e spara più velocemente
- [x] Transizioni tra livelli (breve schermata "Level X")
- [x] Schermata titolo con musica title e "Press Enter to Start"
- [x] Schermata vittoria con musica ending dopo Boss 3
- [x] High score persistente (localStorage)
- [x] Sfondo parallax variabile per livello (layer diversi per ogni livello)
- [x] Polish: screen shake sulle esplosioni, flash hit, smooth transitions
- [x] Game over con opzione "Retry" o "Quit to Title"

### Cosa si può fare alla fine della M3
Gioco completo dall'inizio alla fine: title screen → 3 livelli con boss → ending. Highscore salvato, audio completo, effetti visivi di polish.

---

## Struttura File (prevista)

```
spaceShooter/
├── index.html
├── SPEC.md
├── css/
│   └── style.css
├── js/
│   ├── main.js          # Entry point, game loop
│   ├── game.js           # Game state manager
│   ├── player.js         # Nave giocatore
│   ├── enemies.js        # Nemici + spawner
│   ├── boss.js           # Boss logic
│   ├── bullets.js        # Proiettili (player + nemici)
│   ├── powerups.js       # Power-up
│   ├── explosions.js     # Sistema esplosioni
│   ├── background.js     # Parallax scrolling
│   ├── audio.js          # Audio manager
│   ├── ui.js             # HUD, menu, schermate
│   ├── input.js          # Input handler
│   └── utils.js          # Collision detection, helpers
└── assets/
    ├── backgrounds/
    ├── music/
    ├── sounds/
    └── sprites/
```
