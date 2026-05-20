let cart = {};

// إضافة للسلة

function addToCart(product, price){

  if(cart[product]){

    cart[product].quantity++;

  }

  else{

    cart[product] = {

      price:price,

      quantity:1

    };

  }

  updateCart();

}

// حذف منتج

function removeFromCart(product){

  delete cart[product];

  updateCart();

}

// تحديث السلة

function updateCart(){

  let cartItems =
  document.getElementById("cart-items");

  let total = 0;

  cartItems.innerHTML = "";

  for(let product in cart){

    let item = cart[product];

    total += item.price * item.quantity;

    let li =
    document.createElement("li");

    li.style.margin = "15px 0";

    li.style.fontSize = "18px";

    li.style.listStyle = "none";

    li.innerHTML = `

    ${product} × ${item.quantity}

    - ${item.price * item.quantity} JD

    <button
    onclick="removeFromCart('${product}')"
    class="delete-btn">

    حذف

    </button>

    `;

    cartItems.appendChild(li);

  }

  document.getElementById("total")
  .innerText =

  "المجموع : " + total + " JD";

}

// CONTACT FORM

const form =
document.getElementById("contactForm");

if(form){

  form.addEventListener("submit",

  function(event){

    event.preventDefault();

    alert("تم إرسال الطلب بنجاح ✔");

    form.reset();

  });

}