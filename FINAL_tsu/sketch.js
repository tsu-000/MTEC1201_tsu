let cW = 800;
let cH = 800;

let state = "startScreen"; //Jolie taught me how to save states as Strings 

let cloud1;
let cluod2;
let cloud3;
let player;
let pollen = []; //declaring pollen array
let score = 0;

let flufffont;
let plantfont;
let butterfly;
let endScreen;
let bg;
let music;

function preload(){
  flufffont = loadFont('Fonts/Fluff.ttf');
  plantfont = loadFont('Fonts/Plant.ttf');
  butterfly = loadImage ('Images/butterfly.png');
  endScreen = loadImage ('Images/EndScreen.gif');
  bg = loadImage ('Images/backGround.gif');
  music = loadSound('Sounds/Music.mp3');
}




function setup() {
  createCanvas(cW,cH);
  imageMode (CENTER);
  textAlign (CENTER);
  time = millis();
  cloud1 = new Cloud(); //creating cloud objects 
  cloud2 = new Cloud();
  cloud3 = new Cloud(); 
  player = { 
    x: cW / 2, y: cH * 0.8, w: 50, h: 50, speed: 5 
  }; //researched and found colons to define the limits of the value of the variables relating to an object https://medium.com/@perreta/exploring-colons-68ee995d84e0 
}



function draw() { 
  if (state == "startScreen")
    {
    startScreen();
  }
  else if (state == "rules") 
	{
    rules();
  } 
  else if (state == "game")
    {
    game();
     if (score >= 10){
      state = "gameOver";
    }
  }
  else if (state == "gameOver")
  {
    gameOver();
  }
}


function startScreen()
{ 
  push;
  background (240, 176, 218);
  textSize(50);
  fill(54, 143, 36);
  textFont(plantfont);
  textAlign(CENTER);
  text ("POLLEN COLLECTOR", cW/2, cH/2-100);
  textSize(30);
  text("PRESS *S* TO START", cW/2, cH/2);
  pop;
}

function rules()
{
  push;
  background (240, 176, 218);
  textAlign(CENTER);
  textSize(30);
  textFont(flufffont);
  fill(54, 143, 36);
  text ("Use the arrow keys to collect the pollen",cW/2, cH/2-100);
  text ("Collect 10 pieces of pollen to win!", cW/2, cH/2);
  text ("Press *S* to start", cW/2, cH/2+100);
  pop;
}


//for the actual game section I had Jolie & Kate from ENT help me a great amount
function game() {
  imageMode(CENTER);
  bg.resize(800,800); 
  image(bg, cW/2, cH/2);
  cloudB();
  butterflyP();
  //actual game section
  if (keyIsDown(LEFT_ARROW)) player.x -= player.speed;
  if (keyIsDown(RIGHT_ARROW)) player.x += player.speed;
  if (keyIsDown(UP_ARROW)) player.y -= player.speed;
  if (keyIsDown(DOWN_ARROW)) player.y += player.speed;
  // Keep the player inside the canvas.
  player.x = constrain(player.x, player.w / 2, cW - player.w / 2);  //constrain to keep in the canvas from p5js reference
  player.y = constrain(player.y, player.h / 2, cH - player.h / 2);


  
  //array code structure taken from pokorny's examples from his class github  https://github.com/entertainmenttechnology/Pokorny-MTEC1201_D02-Fall2026/blob/main/examples/session%2011-02%20-%20OOP%202/sketch.js
  fill(255, 220, 0);
  for (let i = pollen.length - 1; i >= 0; i--) {
    const pollenP = pollen[i];
    stroke (237, 184, 24);
    strokeWeight(5);
    ellipse(pollenP.x, pollenP.y, pollenP.r * 2, pollenP.r * 2);
    if (dist(player.x, player.y, pollenP.x, pollenP.y) < pollenP.r + player.w / 2) {
      pollen.splice(i, 1); //my friend more familiar w coding sent me to https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice to learn how to get my desired goal
      score++;
      if (score < 10) spawnCollectible();
    }
  }

  function cloudB (){
     push;
  noStroke();
  fill(255);
    cloud1.create();
    cloud1.move();
    cloud2.create();
    cloud2.move();
    cloud3.create();
    cloud3.move(); //these call to make and move the clouds and i attempted to make multiple w a for loop but couldnt get it to
  pop;
  }
  function butterflyP(){
    imageMode(CENTER);
    image(butterfly,player.x, player.y, player.w, player.h);
  }
  
  fill(255);
  textSize(28);
  textAlign(LEFT, TOP);
  text("Collected: " + score, 20, 20);
  
}

function spawnCollectible() {
  pollen.push({ x: random(30, cW - 30), y: random(30, cH - 30), r: 18 });
}

class Cloud {
  constructor (){
    //setting the starting position & size of the clouds randomly on the screen
    this.x = random(cW);
    this.y = random(cH/2);
    this.length =random(40,100);
    this.m =0; //movement value stored
  }

  create() {
    rect(this.x+this.m,this.y,this.length+100,this.length,40);
    circle(this.x+this.m+40,this.y,this.length);
    circle(this.x+this.m+85,this.y,this.length+30);
  }

  move(){
    if (this.x+this.m<cW){
      this.m = this.m+2
    }
    else{
      this.m = this.m - cW;
      this.y = random(cH/2)
    }
  }
//cloud code taken and altered from coding train classes video submissions https://editor.p5js.org/renatazp/sketches/90ib3QZlh 

}


function gameOver (){
  endS();

  function endS (){
    imageMode(CENTER);
    endScreen.resize(800,800); //resize from p5js reference 
    image(endScreen, cW/2,cH/2);
    noStroke ();
    fill (64, 43, 7);
    textSize(50);
    textFont(plantfont);
    textAlign(CENTER);
    text ("THANK YOU FOR PLAYING", cW/2, cH/2-100);
    textSize(30);
    text("PRESS *S* TO RESTART", cW/2, cH/2)
  }

}


function keyPressed(){
  if (key === 's'){
    if (state == "startScreen"){
      music.play();
      state = "rules";
    }
    else if (state == "rules"){
      state = "game";
      pollen = [];
      spawnCollectible();
    }
    else if (state=="gameOver"){
      state = "startScreen";
      score = 0;
      music.stop();
    }
  }
}
