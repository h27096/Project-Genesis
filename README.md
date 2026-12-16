# Project Genesis

**Henry Games · Pre-Alpha 0.1**

A playable 3D underground-facility sandbox, developed using Three.js and JavaScript. Inspired by the idea of founding an advanced underground civilization. This is an original prototype, not a finished game.

## Current features

- Third-person and first-person views.
- Explorable central atrium, directorate, robotics laboratory, reactor room, and connecting corridors.
- WASD movement, sprinting, camera controls, sliding automatic doors.
- Interactive director terminal, reactor management, robotics fabrication console, and one animated robot.
- Saves reactor status and fabricated robot to the browser's local storage.
- Lightweight geometry generated in code; no external artwork needed.

## Play

The source uses JavaScript modules, so **run it from a web server** rather than opening `index.html` as a `file://` URL.

### GitHub Pages

Open the repository's **Settings → Pages**, choose **Deploy from a branch**, and select **main** and **/(root)**. When GitHub finishes deploying, the game will be hosted at:

`https://h27096.github.io/Project-Genesis/`

### On Windows

From the repository directory:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000/` in your browser. Internet access is needed to load Three.js from the CDN.

## Controls

| Key | Action |
| --- | --- |
| W A S D | Walk |
| Shift | Sprint |
| Mouse | Look around (click the game to capture pointer) |
| V | Toggle first-/third-person camera |
| E | Interact with a nearby terminal |
| Esc | Release mouse |
| Close button | Exit terminal |

## Planned features

Modular facility construction, NPC researchers, robotic jobs and pathfinding, resource management, elevators, research tree, expanded surface area and improved animations.

## Structure

- `index.html`: game interface and entry point
- `styles.css`: UI styling
- `src/main.js`: Three.js scene and gameplay prototype

Project Genesis is a work in progress.