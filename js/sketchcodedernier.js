let img;
let img2; //on crée 2 variables une pour chaque images

async function setup() {
  
createCanvas(windowWidth,windowHeight);
background(20, 31, 97)
//blendMode(LIGHTEST)
// for(let i=0; i<400;i+=80){
  // square(i,150,30)
  
img = await loadImage(' fruits/fleure.png');
img2 = await loadImage('fruits/crane.png');

angleMode(DEGREES)
imageMode(CENTER);
img.resize(900,0)
img2.resize(900,0)


// img.filter(GRAY)
img2.filter(INVERT)
noSmooth();

//img2.resize(300,0)

}
//let x =  width/2+random(-10,2); ///AJOUTER DE L'aléatoire


 function draw() {
//Calcul aléatoire d'une position :
  let x = random(width);
  let y = random(height);
  let dimension = 100;
  
  //Découper le fragment :
  frag = get(x, y, dimension, dimension);

  //Dessiner le fragment
//   push()
//  // noTint()
//   imageMode(CORNER)
//   image(frag, x+random(-1,1), y+random(-1,1));
//   pop()
}



  function mousePressed() {
    aleatoire=random(2)
    // dessin();
      
    if(aleatoire<1){
    dessin();
     }if(aleatoire>1){
      dessin2();
     } 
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

function dessin2(){ 

 tint(50+random(82), 192, 217,200);
push();
blendMode(LIGHTEST);
translate(mouseX, mouseY);
// rotate(random(360)); 
image(img2, 0, 0);
pop();
}



