let aa = "*";
let taxt = "";
let taxt2 = "";

let x = 0;
let z = 0;

document.getElementById("b").textContent = aa;

for( let i = 1; i <= 5; i++) {
   for( let j = 1; j <= i; j++){
     taxt += " * ";
   }

    taxt += "<br>";
}
document.getElementById("c").innerHTML = taxt;

for( let x = 1; x <= 5; x++) {
   for( let z = 5; z >= x; z--){
     taxt2 += " * ";
   }

    taxt2 += "<br>";
}
document.getElementById("d").innerHTML = taxt2;



