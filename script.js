// Loader
window.onload = () => {
setTimeout(()=>{
document.querySelector(".loader").style.display="none";
},1200);
};

// Cursor
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{
cursor.style.left = e.clientX+"px";
cursor.style.top = e.clientY+"px";
});



function addToCart(name, price, image){

let cart = JSON.parse(localStorage.getItem("venomCart")) || [];

cart.push({
name:name,
price:price,
image:image,
qty:1
});

localStorage.setItem("venomCart", JSON.stringify(cart));

alert("Added To Cart 🛒");
}