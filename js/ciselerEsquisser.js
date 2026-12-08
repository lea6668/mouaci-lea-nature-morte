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
 


function dessin(){ 
tint(random(255),100,255);
push();
 blendMode(LIGHTEST);
translate(mouseX, mouseY);
// rotate(random(360)); 
image(img, 0, 0);
pop();
}





