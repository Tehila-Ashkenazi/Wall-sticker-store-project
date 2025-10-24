//מקבלת קוד מוצר ומציגה אותו עם כל  הפרטים שלו
function createDetail() {
    let id = localStorage.getItem("product");
    let allProducts = JSON.parse(localStorage.getItem("allProducts"));
    let product = allProducts.find(p => p.id == id);
    if (!product) return;

    // עוטף מרכזי
    let container = document.createElement('div');
    container.id = 'detail-container';

    let d = document.createElement('div');
    d.className = "card";

    let i = document.createElement('img');
    i.src = product.pic;
    i.className = "pic";
    d.appendChild(i);

    let content = document.createElement('div');
    content.className = "content";

    let h = document.createElement('h3');
    h.className = "name";
    h.innerText = product.name;
    content.appendChild(h);

    let price = document.createElement('p');
    price.className = "price";
    price.innerText = product.price + " ₪";
    content.appendChild(price);

    let size = document.createElement('p');
    size.className = "size";
    size.innerText = "גודל: " + product.size;
    content.appendChild(size);

    let desc = document.createElement('p');
    desc.className = "desc";
    desc.innerText = product.desc;
    content.appendChild(desc);

    let iconContainer = document.createElement('div');
    iconContainer.className = "icon-container";

    let ic = document.createElement('span');
    ic.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
    ic.className = "icon";
    ic.id = product.id;
    ic.addEventListener("click", addProduct);
    iconContainer.appendChild(ic);

    let heart = document.createElement('span');
    heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
    heart.className = "heart";
    heart.id = product.id;
    heart.addEventListener("click", addProduct);
    iconContainer.appendChild(heart);

    content.appendChild(iconContainer);
    d.appendChild(content);

    container.appendChild(d);
    document.body.appendChild(container);
}

window.addEventListener("DOMContentLoaded", createDetail);


//הוספת מוצר
//בודק האם המוצר קיים אם כן מוסיף רק לכמות +1
// localStorage אם לא מוסיף אותו לסל ב
//מציגה הודעה מתאימה
function addProduct(){
    let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
    if (!ShoppingCart) {
        let ShoppingCart = []
        localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
    }
    let flag = false
    let e = event.currentTarget.id
    let allProducts = JSON.parse(localStorage.getItem('allProducts'))
    for (let index = 0; index < ShoppingCart.length; index++) {
        if (ShoppingCart[index].id == e) {
            flag = true
            ShoppingCart[index].count++
            localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
            break;
        }
    }
    if (flag == false) {
        let i
        for (i = 0; i < allProducts.length && allProducts[i].id != e; i++);
        let newProduct = {
            cat: allProducts[i].cat,
            pic: allProducts[i].pic,
            name: allProducts[i].name,
            id: allProducts[i].id,
            price: allProducts[i].price,
            size: allProducts[i].size,
            desc: allProducts[i].desc,
            count: allProducts[i].count
        }
        ShoppingCart.push(newProduct)
        localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
    }
   let d=document.createElement('div')
   document.body.appendChild(d);
     d.innerText="המוצר נוסף בהצלחה ✓"
   d.className="message hidden"
   d.id="message"
   document.getElementById("message").classList.remove("hidden");
   setTimeout(() => closMessage(), 2000);
}
//כפתור חזרה לדף הקודם
 let b = document.createElement("button");
   document.body.appendChild(b);
//     b.className = "section-header";
  b.innerText = "→";
    b.addEventListener("click",back)
    function back(){
      window.history.back() 
    }
    //סוגר את ההודעה לאחר שתי שניות
    function closMessage(){
   document.getElementById("message").classList.add("hidden");
}