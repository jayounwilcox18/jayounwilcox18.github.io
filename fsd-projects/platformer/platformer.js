$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "gold"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
     //toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(300, 650, 200, 30, "gold");
 createPlatform(1, 520, 300, 30, "gold");
 createPlatform(300, 400, 200, 30, "gold", 300, 400, 5);
 createPlatform(600, 325, 200, 30, "gold");
 createPlatform(430, 190, 200, 30, "gold");
  createPlatform(900, 250, 200, 30, "gold" );
    createPlatform(1175, 325, 200, 30, "gold");
    createPlatform(1175, 625, 35, 450, "gold");
    createPlatform(1005, 525, 35, 450, "gold");
    createPlatform(835, 625, 35, 450, "gold");
    //createPlatform(835, 625, 35, 450, "gold");
  createPlatform(100, 125, 200, 30, "#f76002"); 


    // TODO 3 - Create Collectables
createCollectable("database", 50, 695, 0, 0);
createCollectable("database", 440, 145, 0.5, 0.7);
createCollectable("database", 1255, 170, 0.5, 1);
createCollectable("database", 1350, 695, 0, 0);
    
    // TODO 4 - Create Cannons
 createCannon("top", 250, 700);
 createCannon("top", 600, 800);
 createCannon("right", 690, 1000);
 createCannon("left", 225, 700);
 createCannon("top", 975, 700);

    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
