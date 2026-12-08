let img;


async function setup() {
createCanvas(windowWidth,windowHeight);
//blendMode(LIGHTEST)
// for(let i=0; i<400;i+=80){
  // square(i,150,30)
  
img = await loadImage('fruits/fleure.png');


angleMode(DEGREES)
imageMode(CENTER);
img.resize(900,0)



img.filter(GRAY)
img.filter(INVERT)
noSmooth();



}
//let x =  width/2+random(-10,2); ///AJOUTER DE L'aléatoire



function draw(){
 
  push();
  let c = get();
  translate(width / 2, height / 2);

//changer l'échelle
  scale(-1, -1);
  tint(255, 50);

  image(c, 0, 0);
  pop();
}


  function mousePressed() {
    dessin();
  background(253, 181, 255,0);
}
  // push();
  // translate(mouseX, mouseY);
  // rotate(random(360));
  // image(img, 0, 0);
  // pop();


function dessin(){ 
tint(random(255),100,255);
push();
 blendMode(LIGHTEST);
translate(mouseX, mouseY);
// rotate(random(360)); 
image(img, 0, 0);
pop();
}







