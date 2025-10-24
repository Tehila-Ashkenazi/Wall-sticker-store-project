function createCards() {

    let ct = sessionStorage.getItem('cat');
    let allProducts = JSON.parse(localStorage.getItem('allProducts'));
    let container = document.getElementById('card-container');
    container.innerHTML = ""; // לנקות קודם

    for (let index = 0; index < allProducts.length; index++) {
        if (ct == 'כל החנות' || ct == allProducts[index].cat) {
            let d = document.createElement('div');
            d.className = "card";

            // תמונה
            let i = document.createElement('img');
            i.src = allProducts[index].pic;
            i.className = "pic";
            i.id = allProducts[index].id;
            i.addEventListener("click", moreDetails);
            d.appendChild(i);

            // שם המוצר
            let h = document.createElement('h3');
            h.className = "name";
            h.innerText = allProducts[index].name;
            d.appendChild(h);

            // מחיר
            let p = document.createElement('p');
            p.className = "price";
            p.innerText = allProducts[index].price + ' ₪';
            d.appendChild(p);

            // אייקונים
            let iconContainer = document.createElement('div');
            iconContainer.className = "icon-container";

            let ic = document.createElement('span');
            ic.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
            ic.className = "icon";
            ic.id = allProducts[index].id;
            ic.addEventListener("click", addProduct);
            iconContainer.appendChild(ic);

            let heart = document.createElement('span');
            heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
            heart.className = "heart";
            heart.id = allProducts[index].id;
            heart.addEventListener("click", addProduct);
            iconContainer.appendChild(heart);

            d.appendChild(iconContainer);

            container.appendChild(d);
        }
    }
}


createCards();
//הוספת מוצר
//בודק האם המוצר קיים אם כן מוסיף רק לכמות +1
// localStorage אם לא מוסיף אותו לסל ב
//מציגה הודעה מתאימה
function addProduct() {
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
//פרטים נוספים
//localStorageשומר את קוד המוצר  ב
//כל פעם בלחיצה על מוצר מעביר אותו לדף פרטי מוצר
function moreDetails() {
    localStorage.setItem('product', event.currentTarget.id)
    window.location = '../details/moreDetails.html'
}
//סוגר את ההודה לאחר שתי שניות
function closMessage(){
   document.getElementById("message").classList.add("hidden");
}