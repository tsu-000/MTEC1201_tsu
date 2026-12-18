
//setting variables 
//canvas size 
let cSH = 600;
let cSW = 800;
//scene variable 
let introScene = 0;
//bee movement variable 
let beeX = cSW/4;
let beeY = cSH/4;
//fonts :D
let flufffont;
let plantfont;
//the smiley flower :))))
let flower;
//the bulb sizes
let elW1 = 1;
let elH1 = 1;
let elW2 = 1;
let elH2 = 1;
let elW3 = 1;
let elH3 = 1;
//time and fade stuff for the instructions
let currentTime = 0;
let fade=255;
let timer =10000;
let fadeAmount = 1;
let startTime = 0;
//the wincons
let winflower1 = false;
let winflower2 = false; 
let winflower3 = false;

let cloud1;
let cloud2;
let cloud3;


//loading all the fonts and pictures :3
function preload() {
  flufffont = loadFont('Fonts/Fluff.ttf');
  plantfont = loadFont('Fonts/Plant.ttf');
  flower = loadImage('Images/smileflower.png');
}




function setup() {
  createCanvas(cSW, cSH);
  cloud1 = new Cloud();
  cloud2 = new Cloud();
  cloud3 = new Cloud();
}

function draw() {
  background(190, 242, 176);

if (introScene == 0){
  drawIntro();
}
if (introScene == 1){
  drawGame();
}

if (winflower1 == true && winflower2 == true && winflower3 == true){
  winscreen();
}
}

//intro screen function
function drawIntro(){

  textSize(50);
  fill(255, 145, 240);
  textFont(plantfont);
  textAlign(CENTER);
  text("POLLINATOR GAME", cSW/2, cSH/2-100);
  textSize(30);
  text("PRESS *S* TO START", cSW/2, cSH/2);
}

//all the keypressed stuff I also have to reset variables after the reset
function keyPressed() {
  if (key === 's') {
    introScene = 1;
    let startTime = millis();
    currentTime = startTime;
  }
  if (key === 'r') {
    introScene = 0;
    winflower1 = false;
    winflower2 = false;
    winflower3 = false;
    elW1 = 1;
    elH1 = 1;
    elW2 = 1;
    elH2 = 1;
    elW3 = 1;
    elH3 = 1;
} 
}

function bee (){
  //this arrowkey movement code was taken from the p5.js reference page for keyIsDown() 
  if (keyIsDown(LEFT_ARROW) === true) {
    beeX -= 3;
  }

  if (keyIsDown(RIGHT_ARROW) === true) {
    beeX += 3;
  }

  if (keyIsDown(UP_ARROW) === true) {
    beeY  -= 3;
  }

  if (keyIsDown(DOWN_ARROW) === true) {
    beeY += 3;
  }

  //i dont exactly remember why i push and pop these but i think i wanted to have them seperate bc it kept on interfering w the instruction text
  //this is the bee shapes just taken straight from my ss 2
  push();
  stroke(132, 202, 235);
  strokeWeight(3);
  fill (171, 249, 255);
  circle (beeX-10,beeY-20,15)
  circle (beeX+10,beeY-20,15)
  fill (255, 239, 119);
  stroke (0,0,0);
  strokeWeight (5);
  circle( beeX, beeY, 30);
  fill (0,0,0);
  circle (beeX, beeY, 10);
  noStroke();
  fill (255, 239, 119);
  circle (beeX, beeY, 5);
  pop();
}

function hills(){
  background(205, 235, 247);
  //hills for background
  push();
  noStroke();
  fill(128, 207, 116);
ellipse (cSW/3,600,800,300);
  fill(130, 227, 99);
  ellipse (cSW*2/3,600,800,300);
  pop();
}

function stems () {
  push();
  noStroke();
   fill (52, 150, 58);
  rect(cSW*3/4,cSH-200,10,300);
  rect(cSW*1/4,cSH-200,10,300);
  rect(cSW*1/2,cSH-300,10,300);
  pop();

}

function bulb (){
  push();
  fill (52, 150, 58);
  noStroke();
  ellipseMode(CENTER)
  ellipse (cSW*3/4,cSH-200,elW1,elH1);
  ellipse (cSW*1/4,cSH-200,elW2,elH2);
  ellipse (cSW*1/2,cSH-300,elW3,elH3);
  pop();
}


//the intro instructions that fade away after like 7 seconds?? 
//i tried to experiment w it showing back up after the reset and couldnt rly firgure it out so i just made it so that the instructions fade away and dont come back after the reset
function instructions(){
  textSize(30);
  currentTime = millis();
  push();
  textAlign(LEFT);
  fill(0,0,0, fade);
  stroke(255,255,255, fade);
  strokeWeight(3);
  textFont(flufffont);
  text("Use the arrow keys to move the bee to the stems", 50, cSH/2-100);
  text("Click the top of the stem to make the flower grow", 50, cSH/2-150);
  
  //this is the timer to make the instructions fade away!
  if (currentTime - startTime > timer) 
{
  print(fade);
  print (currentTime);
  fade -= fadeAmount;
   }
   pop();
}

function drawGame(){
  
  cloud1.create();
  cloud2.create();
  cloud3.create();
  cloud1.move();
  cloud2.move();
  cloud3.move();
  hills();
  
  stems();

  instructions();
  bulb();
  //i took the like true false to make the winscreen based on the boolean page on p5js references
  if (winflower1 == true){
    flowerImage1();
    
  }
  if (winflower2 == true){
    flowerImage2();
  }
  if (winflower3 == true ){
    flowerImage3();
  }
bee();
}
//congratulation u won screen 
function winscreen(){

  background(255, 239, 119);
  textAlign(CENTER);
  textSize(50);
  fill(168, 116, 219);
  textFont(plantfont);
  text("Flowers have grown!", cSW/2, cSH/2-100);
  text("Press *R* to restart", cSW/2, cSH/2);
  image(flower, cSW/2-50, cSH/2+50, 120, 120);
}

//pressing the mouse makes the bulb grow into a funny flower w a smile :)
function mousePressed() 
{ if (dist(mouseX, mouseY, cSW*3/4,cSH-200) < 10 && winflower1 == false && dist(beeX,beeY,mouseX,mouseY) < 50) {
   elW1 += 3;
  elH1 += 3;
}
 
  if (elW1 > 50 || elH1 > 50){ 
    winflower1 = true;
    elW1 = 5;
    elH1 = 5;
  }


  if (dist(mouseX, mouseY, cSW*1/4,cSH-200) < 10 &&winflower2 == false && dist(beeX,beeY,mouseX,mouseY) < 50) {
    elW2 += 3;
    elH2 += 3;
    }
     if (elW2 > 50 || elH2 > 50){ 
      winflower2 = true;
      elW2 = 5;
      elH2 = 5;
  }
if (dist(mouseX, mouseY, cSW*1/2,cSH-300) < 10 && winflower3 == false && dist(beeX,beeY,mouseX,mouseY) < 50) {
    elW3 += 3;
    elH3 += 3;  
}
  if (elW3 > 50 || elH3 > 50){
    winflower3 = true;
    elW3 = 5;
    elH3 = 5;
  }


}
  //flowers functionified 
function flowerImage1(){
  image(flower, cSW*3/4-50, cSH-300, 120, 120);
}
function flowerImage2(){
  image(flower, cSW*1/4-50, cSH-300, 120, 120);
}
function flowerImage3(){
  image(flower, cSW*1/2-50, cSH-400, 120, 120);
}


class Cloud {
  constructor() {
    this.x = random(displayWidth/2);
    this.y = random(displayHeight/2);
    this.length = random(40, 100);
    this.m = 0;
  }

  create() {
    rect(this.x + this.m, this.y, this.length + 100, this.length, 40);
    circle(this.x + this.m + 40, this.y, this.length);
    circle(this.x + this.m + 85, this.y, this.length + 30);
  }

  move() {
    if (this.x + this.m < displayWidth/2) {
      this.m = this.m + 2;
    } else {
      this.m = this.m - displayWidth/1.5;
      this.y = random(displayHeight/2);
    }
  }
}