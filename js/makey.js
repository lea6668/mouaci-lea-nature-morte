let img;
let img2

async function setup() {
  
createCanvas(windowWidth,windowHeight);
background(20, 31, 97)

  

img = await loadImage('fruits/corbeaudessin.png');
img2 = await loadImage ('fruits/final pinceau.png')
angleMode(DEGREES)
imageMode(CENTER);
img.resize(900,0)

img.filter(INVERT)
noSmooth();



}


 
  function draw(){

  let x = random(width);
  let y = random (height); 
  let size = random (300, 100); 
  image(img2, x, y, size, size); 
  
}




  function mousePressed() {
    
     dessin();
  background(253, 181, 255,0);
}
 
let v =100;
let b = 255;

function dessin(){ 
tint(random(255),v,b);
push();
 blendMode(LIGHTEST);
translate(mouseX, mouseY);
// rotate(random(360)); 
image(img, 0, 0);
pop();
}
 function keyPressed(){  
console.log(key)
if(key==="ArrowRight"){
  background(129, 50, 168);

}


if(key==="ArrowLeft"){


v=255;
b=0;
  }

} 