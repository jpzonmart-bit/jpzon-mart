document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      alert("✅ Product added to cart! (Demo)");
    });
  });
});
let cart=0;

function addCart(){
cart++;
document.getElementById("cart").innerHTML="Cart: "+cart;
}