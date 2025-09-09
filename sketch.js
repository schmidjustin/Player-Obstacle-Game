/*
  This program is a quick game where you control a player and you have to dodge the obstacles. This took a lot of time to make since we're not familiar with JavaScript in the slightest, so it was really difficult to learn. We had to learn how to assign variables and essentially learn the entire language from scratch, but it worked out in the end. There was most likely a much better way of writing this code, but this way was the easiest for us to understand and write. Most of the time we spent was trying to figure out why our program wasn't running since there was a big period of time where the program refused to run. After we fixed that, the colors stopped working so we spent another hour trying to fix that. Overall, this program was extremely difficult to write since we had to learn an entire new language with some decently difficult documentation. 
  We used Object Oriented Programm (OOP) to help us make the program easier to write. We used Object Oriented Programming in our War Card Game that we made a few months ago. The Object Oriented Programming in JavaScript works similiarly but took a bit longer to understand because of constructors. This took a lot of researching and digging to figure out how it worked. This is because JavaScript is eerily similiar to Python but different in a lot of ways. So it was hard to break habits that we've built on Python since you can write similiar things in python. Object Oriented Programming uses a lot of abstraction to make the code easier to read. Furthermore, it allows a lot of repetition to be built into the code, allowing for all the code to essentially be connected. This makes the code very easy to read and easy to fix (since there were a lot of issues).
  We decided to add another level because we had extra time to work on it. The seond level caused a whole load of problems that took a while to fix. First, we decided to make the walls move in the second level. This took time to code because we didn't really know what we were doing and had to do some research, after a bit we figured it out. Once we designed the level's layout, we play tested it and it worked perfectly. After a few hours of not touching the code, we tried it again to see the second level completely malfunction. We weren't sure why after the first level instead of moving to the second level it flashed the first level all over the screen. We realized we had a wrong if-statement but still was confused why it had worked eariler but not now. After some of our friends played it, they asked for a way to rerun the code without clicking 'Run', this yet again caused the entire code to malfunction, this time running and then instantly crashing. We moved some code to fix the issue. Furthermore, one of our friends asked for "WASD" to be used as the controls, so we quickly coded the in after figuring out what number WASD corresponds to, since you can't just input WASD apparently. Overall this project was extremely fun to make and was something we could always work on since there was so much to work on.
*/

// declaring variables for later use
let walls = [];
let walls2 = [];
let walls3 = [];
let finishLine = [];
let finishLine2 = [];
let finishLine3 = [];
let player1;
var playerLives = 6;
var no_glitch_lives = playerLives - 1;
let sceneNum = 0;
let nextLevel = false;
let nextLevel2 = false;
let gameWon = false;
let gameEnded = false;


// this makes the canvas and the walls/finish line that is made using classes (explained later)
function setup() {
  createCanvas(400, 400);
  noStroke();

  // inputs wall positions into a list (push is append from python)
  walls.push(new Walls(0, 0, 100, 1, color(255, 255, 255)));
  walls.push(new Walls(0, 0, 3, 40, color(255, 255, 255)));
  walls.push(new Walls(0, 50, 50, 350, color(255, 0, 0)));
  walls.push(new Walls(100, 0, 50, 300, color(255, 0, 0)));
  walls.push(new Walls(0, 350, 400, 50, color(255, 0, 0)));
  walls.push(new Walls(185, 75, 50, 400, color(255, 0, 0)));
  walls.push(new Walls(150, 0, 400, 50, color(255, 0, 0)));
  walls.push(new Walls(235, 75, 85, 50, color(255, 0, 0)));
  walls.push(new Walls(350, 0, 50, 400, color(255, 0, 0)));
  walls.push(new Walls(267, 160, 400, 50, color(255, 0, 0)));
  walls.push(new Walls(231, 350, 50, 400, color(255, 0, 0)));
  walls.push(new Walls(235, 240, 40, 50, color(255, 0, 0)));
  walls.push(new Walls(305, 210, 50, 400, color(255, 0, 0)));
  finishLine.push(new Finish(235, 290, 70, 60, color(255, 255, 255)));

  walls2.push(new Walls(0, 0, 500, 3, color(255, 255, 255), 0));
  walls2.push(new Walls(0, 0, 3, 500, color(255, 255, 255), 0));
  walls2.push(new Walls(0, 400, 1000, 1, color(255, 255, 255)));
  walls2.push(new Walls(700, 0, 30, 250, color(255, 0, 0), 3.5));
  walls2.push(new Walls(700, 290, 30, 120, color(255, 0, 0), 3.5));
  walls2.push(new Walls(900, 0, 30, 150, color(255, 0, 0), 3.5));
  walls2.push(new Walls(900, 190, 30, 210, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1000, 0, 30, 50, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1000, 90, 30, 310, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 0, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 80, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 160, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 240, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 320, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1200, 400, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 40, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 120, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 200, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 280, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 360, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(1500, 440, 250, 40, color(255, 0, 0), 3.5));
  walls2.push(new Walls(8000, 300, 250, 50, color(255, 0, 0), 15));
  walls2.push(new Walls(8000, 100, 250, 50, color(255, 0, 0), 15));
  walls2.push(new Walls(8350, 20, 250, 50, color(255, 0, 0), 15));
  walls2.push(new Walls(8350, 350, 250, 50, color(255, 0, 0), 15));
  finishLine2.push(new Finish(380, 0, 20, 400, color(255, 255, 255)))
 
  walls3.push(new Walls(0, 50, 320, 50, color(255, 0, 0)));
  walls3.push(new Walls(350, 0, 50, 400, color(255, 0, 0)));
  walls3.push(new Walls(50, 0, 400, 15, color(255, 0, 0)));
  walls3.push(new Walls(50, 130, 320, 50, color(255, 0, 0)));
  walls3.push(new Walls(20, 350, 310, 50, color(255, 0, 0)));
  walls3.push(new Walls(0, 50, 20, 400, color(255, 0, 0)));
  walls3.push(new Walls(50, 200, 125, 60, color(255, 0, 0)));
  walls3.push(new Walls(200, 180, 10, 50, color(255, 0, 0)));
  walls3.push(new Walls(233, 205, 96, 50, color(255, 0, 0)));
  walls3.push(new Walls(50, 255, 279, 25, color(255, 0, 0)))
  walls3.push(new Walls(50, 280, 30, 50, color(255, 0, 0)))
  walls3.push(new Walls(100, 300, 30, 50, color(255, 0, 0)))
  walls3.push(new Walls(150, 280, 50, 25, color(255, 0, 0)))
  walls3.push(new Walls(100, 325, 100, 25, color(255, 0, 0)))
  walls3.push(new Walls(200, 280, 100, 20, color(255, 0, 0)))
  walls3.push(new Walls(200, 330, 100, 20, color(255, 0, 0)))
  walls3.push(new Walls(215, 323, 15, 10, color(255, 0, 0)))
  walls3.push(new Walls(231, 220, 15, 10, color(255, 0, 0)))
  walls3.push(new Walls(243.23, 300, 15, 10, color(255, 0, 0)))
  walls3.push(new Walls(330, 300, 20, 30, color(255, 0, 0)))
  finishLine3.push(new Finish(330, 375, 20, 25, color(255, 255, 255)))
  


  // makes player (classes again (explained later))
  player1 = new Player();
}

// actually puts the walls on the screen, checks for collisions
function draw() {
  // background
  background(255);

  // level 1
  if (sceneNum === 0) {
    // goes through the list
    for (let i = 0; i < walls.length; i++) {
      // makes each wall have a body and the ability to collide
      walls[i].body();
      walls[i].checkCollision();
    }

    // same thing as the other for-loop, just for finish line this time
    for (let a = 0; a < finishLine.length; a++) {
      finishLine[a].body();
      finishLine[a].checkCollision();
    }
  }

  // level 2
  else if (sceneNum === 1) {
    // same thing as last time
    for (let i = 0; i < walls2.length; i++) {
      walls2[i].body();
      walls2[i].checkCollision();
      // walls have movement this time
      walls2[i].movement();
    }

    // same thing
    for (let a = 0; a < finishLine2.length; a++) {
      finishLine2[a].body();
      finishLine2[a].checkCollision();
    }

    // this is for the second level, since if you die on the second level the walls keep moving and don't reset
    if (playerLives === no_glitch_lives) {
      // this is originally set to one lower the playerLives, so when you lose a life, they become equal and cause this to run
      no_glitch_lives--;

      // this part resets it
      fill(255, 255, 255);
      rect(0, 0, 400, 400);
      walls2 = []
      finishLine2 = []
      setup();
      draw();

    }
  }

  else if (sceneNum === 2) {
    // same thing as last time
    for (let i = 0; i < walls3.length; i++) {
      walls3[i].body();
      walls3[i].checkCollision();
    }

    // same thing
    for (let a = 0; a < finishLine3.length; a++) {
      finishLine3[a].body();
      finishLine3[a].checkCollision();
    }
  }

  // makes player do stuff
  player1.body();
  player1.move()
  player1.home();


  // constantly checks for the amount of lives you have
  currentPlayerLives();

  // allows you to click space and it reruns the code
  if (gameEnded && keyIsPressed && keyCode === 32) {
    resetGame()
  }
  if (gameWon && keyIsPressed && keyCode === 32) {
    resetGame()
  }
}

// makes the lives show up on the screen 
function currentPlayerLives() {
  // const means constant, these numbers never change
  const margin = 5;
  const radius = 10;

  for (let i = 0; i < playerLives; i++) {
    const x = i * (2 * radius + margin) + radius + margin;

    stroke(0, 0, 0);
    ellipse(x, 385, 2 * radius);
    noStroke();
  }

  // ends the game if you run out of lives
  if (playerLives === 0) {
    gameOver()
  }
}

// makes the player that can move, also makes a spawn point
class Player {
  constructor() {
    this.x = 25;
    this.y = 25;
    this.w = 20;
    this.h = 20;
    this.c = color(0, 255, 0);
  }

  // creates the circle that you use as a player
  body() {
    stroke(0, 0, 0);
    fill(this.c);
    ellipse(this.x, this.y, this.w, this.h);
    noStroke();
  }

  // allows you to move using arrow keys or wasd
  move() {
    if (keyIsDown(65)) {
      this.x -= 3;
    }
    if (keyIsDown(87)) {
      this.y -= 3;
    }
    if (keyIsDown(68)) {
      this.x += 3;
    }
    if (keyIsDown(83)) {
      this.y += 3;
    }
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 3;
    }
    if (keyIsDown(UP_ARROW)) {
      this.y -= 3;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += 3;
    }
    if (keyIsDown(DOWN_ARROW)) {
      this.y += 3;
    }
  }

  // spawn point
  home() {
    if (nextLevel === true) {
      this.y = 25;
      this.x = 25;
      nextLevel = false;

    }
  }
}

// makes the walls (obstacles)
class Walls {
  // constructor is object oriented programming 
  constructor(x, y, w, h, c, speed) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
    this.speed = speed;
  }

  // body refers to the walls substance
  body() {
    fill(this.c);
    rect(this.x, this.y, this.w, this.h);
  }

  // if you want it to move, this is how
  movement() {
    this.x -= this.speed
  }

  // checks for collision
  checkCollision() {
    // level 1 collision
    if (sceneNum === 0 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      player1.y = 25;
      player1.x = 25;
      playerLives--;
      no_glitch_lives = playerLives - 1
    }

    // level 2 collision
    if (sceneNum === 1 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      player1.y = 25;
      player1.x = 25;
      playerLives--;
    }
      
    if (sceneNum === 2 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      player1.y = 25;
      player1.x = 25;
      playerLives--;
      
    }
  }
}

// this is the same code as the walls basically, just changed for the finish line and not to kill you
class Finish {
  constructor(x, y, w, h, c) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
  }

  body() {
    fill(this.c);
    rect(this.x, this.y, this.w, this.h);
  }

  // only difference, instead of killing you, it ends the game in your favor (since you won)
  checkCollision() {
    // level 1 finish
    if (sceneNum === 0 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      sceneNum++;
      player1.x = 25;
      player1.y = 25;
      nextLevel = true;
    }


    if (sceneNum === 1 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      sceneNum++;
      player1.x = 25;
      player1.y = 25;
      nextLevel2 = true;
    }
    // level 2 finish
    if (sceneNum === 2 && player1.x + player1.w / 2 > this.x && player1.x < this.x + this.w && player1.y + player1.h / 2 > this.y && player1.y < this.y + this.h) {
      youWin()
    }
  }
}

// detects when the game is won
function youWin() {
  noLoop();
  textSize(30);
  fill(0, 0, 0);
  text("You Win!", width / 2 - 70, height / 2);
  text("Press Spacebar to Restart", width / 2 - 180, height / 2 + 70)
  gameWon = true;
}

// detects when the game is over
function gameOver() {
  noLoop();
  textSize(30);
  fill(0, 0, 0);
  text("Game Over!", width / 2 - 70, height / 2);
  text("Press Spacebar to Restart", width / 2 - 180, height / 2 + 70)
  gameEnded = true;
}

// detects key presses to restart the game after game over
function keyPressed() {
  if (gameEnded && keyCode === 32) {
    resetGame();
  }
  if (gameWon && keyCode === 32) {
    resetGame()
  }
}

// resets game
function resetGame() {
  walls = [];
  walls2 = [];
  finishLine = [];
  finishLine2 = [];
  player1;
  playerLives = 6;
  sceneNum = 0;
  nextLevel = false;
  gameEnded = false;

  setup();
  loop();
}

