// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
   sky: {
 	imageUrl: "images/backgrounds/backgroundruntime.png",
 	loopWidth: 0,
 	instances: [{ x: 0, y: 350, width: 1400, height: 350 }],
   },
  moon: {
    imageUrl: "images/backgrounds/EVILCHESS.png",
    loopWidth: 0,
    instances: [{x: 100, y: 175, width: 150, height: 150}]
  },

  ground: {
 	imageUrl: "images/backgrounds/ground.png",
 	loopWidth: 0,
 	instances: [{ x: 0, y: 350, width: 1400, height: -400 }, { x: 1400, y: 350, width: 1400, height: -400 }],
   },

  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [{ x: 300, y: 360, width: 300, height: 300, speedX: -2 }, { x: 600, y: 360, width: 300, height: 300, speedX: -2 }, { x: 800, y: 360, width: 300, height: 300, speedX: -2 }],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [{ x: 700, width: 150, height: 150, speedX: 0 }, { x: 900, width: 150, height: 150, speedX: 0 }, { x: 1100, width: 150, height: 150, speedX: 0 }, { x: 500, width: 150, height: 150, speedX: 0 }, { x: 300, width: 150, height: 150, speedX: 0 }, { x: 100, width: 150, height: 150, speedX: 0 }, { x: -300, width: 150, height: 150, speedX: 0 }],
  },
};
