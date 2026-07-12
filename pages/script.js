let cart = 0;

function addCart(){
cart++;
localStorage.setItem("cart",cart);

let item=document.getElementById("cart");
if(item){
item.innerHTML="Cart: "+cart;
}
}


function login(){

let name=document.getElementById("name").value;

if(name==""){
document.getElementById("msg").innerHTML="Enter Name";
}
else{

localStorage.setItem("user",name);

document.getElementById("msg").innerHTML=
"Welcome "+name+" 🎉";

}

}