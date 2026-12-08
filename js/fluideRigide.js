let img;

async function setup() {
createCanvas(windowWidth,windowHeight);

  
img = await loadImage('fruits/final rose.png');


angleMode(CENTER)
imageMode(CENTER);
img.resize(900,0)


img.filter(GRAY)
img.filter(INVERT)

}


function draw(){

for (let i = 0; i < 3; i++) {
  let ecran = get();
  ecran.resize(width-random(100),0);
image(ecran, width/2,height/2,width,height);
    
}


let screen = get(); 
tint(255,10);
let x = width/2+random(-10,10)
let y = height/2+random(-10,10)
image(screen,x,y);
noTint(); 
stroke(105,150,200); 
strokeWeight(random(30)); 
for (let i=0; i<40; i+=1){

    }
    
noStroke()
fill(105,150,200, random(80)); 
x += random(-5,10);

if(x>width){
x=0;
}


 
}

let click = 0;

  function mousePressed() {
    dessin();
   // background(253,181,255,0)
    click = click + 1;

    if(click>5){
click = 0;
clear();
    }
     }


function dessin(){ 
tint(random(255),100,255);
push();
 blendMode(LIGHTEST);
translate(mouseX, mouseY);

image(img, 0, 0);
pop();
}







