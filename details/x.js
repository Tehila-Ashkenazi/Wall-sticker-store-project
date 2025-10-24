
function createCart() {
  debugger
  let sec = document.createElement("section");
  document.body.appendChild(sec);
  sec.className = "container content-section";
  
  //כותרת
  let h2 = document.createElement("h2");
  sec.appendChild(h2);
  h2.className = "section-header";
  h2.innerText = "הסל שלי";

  let row = document.createElement("div");
  sec.appendChild(row);
  row.className = "cart-row";

  let s1 = document.createElement("span");
  row.appendChild(s1);
  s1.className = "cart-item cart-header cart-column";
  s1.innerText = "פריט";

  let s2 = document.createElement("span");
  row.appendChild(s2);
  s2.className = "cart-item cart-header cart-column";
  s2.innerText = "מחיר";

  let s3 = document.createElement("span");
  row.appendChild(s3);
  s3.className = "cart-item cart-header cart-column";
  s3.innerText = "כמות";

  let item = document.createElement("div");
  sec.appendChild(item);
  item.className = "cart-items";

  let cart = myCart;

  for (let i = 0; i < cart.length; i++) {
    //יצירת כרטיס
    let row = document.createElement("div");
    item.appendChild(row);
    row.className = "cart-row";

    let dimg = document.createElement("div");
    row.appendChild(dimg);
    dimg.className = "cart-item cart-column";
    //יצירת תמונה
    let img = document.createElement("img");
    dimg.appendChild(img);
    img.src = cart[i].img;
    img.className = "cart-item-image";

    //יצירת כיתוב
    let title = document.createElement("span");
    dimg.appendChild(title);
    title.className = "cart-item-title";
    title.innerText = cart[i].name;

    //מחיר
    let s = document.createElement("span");
    row.appendChild(s);
    s.innerText = cart[i].price + "₪";
    s.className = "cart-price cart-column";
    //כמות
    let quantity = document.createElement("div");
    row.appendChild(quantity);
    quantity.className = "cart-quantity cart-column";
    //יצירת 3 כפתורים של הכמות
    let b1 = document.createElement("button");
    quantity.appendChild(b1);
    b1.className = "cart-quantity-input";
    b1.innerText = "-";

    let b2 = document.createElement("button");
    quantity.appendChild(b2);
    b2.className = "cart-quantity-input";
    b2.innerText = cart[i].count;

    let b3 = document.createElement("button");
    quantity.appendChild(b3);
    b3.className = "cart-quantity-input";
    b3.innerText = "+";

    //יצירת כפתור
    let b = document.createElement("button");
    quantity.appendChild(b);
    b.innerText = "הסר";
    b.className = cart[i].id;
    b.classList.add("btn");
    b.classList.add("btn-danger");

    // b.addEventListener('click',removeToCart)
    // יצירת ID
  }
}