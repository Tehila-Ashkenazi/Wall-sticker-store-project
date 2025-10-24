//מציג את כל הכרטיסים הקיימים בסל קניות
function ShoppingCart() {
    let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
    let container = document.createElement("section");
  document.body.appendChild(container);
  container.className = "container content-section";
    for (let index = 0; index < ShoppingCart.length; index++) {
        let d = document.createElement('div')
        container.appendChild(d);
        let i = document.createElement('img')
        i.src = ShoppingCart[index].pic;
        i.className = "cart-item-image"
        i.id = ShoppingCart[index].id
        //הוספת ארוע
        i.addEventListener("click", moreDetails)
        d.appendChild(i)
        // שם המוצר 
        let h = document.createElement('h3')
        h.innerText = ShoppingCart[index].name;
        d.appendChild(h)
        h.className = "cart-item-title"
        // מחיר המוצר 
        let p = document.createElement('p')
        p.innerText = ShoppingCart[index].price + '₪';
        d.appendChild(p)
        p.className = "cart-price cart-column"
        //יצירת 3 כפתורים של הכמות

        let b1 = document.createElement("button");
        d.appendChild(b1);
        b1.className = "cart-quantity-input";
        b1.innerText = "-";
        b1.id = ShoppingCart[index].id
        b1.addEventListener("click", remove)


        let b2 = document.createElement("button");
        d.appendChild(b2);
        b2.className = "cart-quantity-input";
        b2.innerText = ShoppingCart[index].count;

        let b3 = document.createElement("button");
        d.appendChild(b3);
        b3.className = "cart-quantity-input";
        b3.innerText = "+";
        b3.id = ShoppingCart[index].id
        b3.addEventListener("click", addProduct)

        //יצירת כפתור הסר
        let b = document.createElement("button");
        d.appendChild(b);
        b.innerText = "✕";
        b.className = ShoppingCart[index].id;
        b.id = ShoppingCart[index].id;
         b.addEventListener("click", () => delet(b.id))
        b.classList.add("btn");
        b.classList.add("btn-danger");
        d.className = "cart-items"; 
    }
    
}

//מפעיל את הפונקציה
ShoppingCart();
//הוספת מוצר
//בודק האם המוצר קיים אם כן מוסיף רק לכמות +1
// localStorage אם לא מוסיף אותו לסםל ב
//וגם מרענן את הדף
function addProduct() {
    let e = event.currentTarget.id
    let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
    for (let index = 0; index < ShoppingCart.length; index++) {
        if (ShoppingCart[index].id == e) {
            ShoppingCart[index].count++
            localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
            window.location = './ShoppingCart.html'
            break;
        }
    }
}
//הפחתת מוצר
//משנה את הכמות במינוס אחד 
//ובודק אם הכמות שווה עכשיו אפס מוחק את המוצר
//ומרענן את הדף
function remove() {
    let e = event.currentTarget.id
    let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
    for (let index = 0; index < ShoppingCart.length; index++) {
        if (ShoppingCart[index].id == e) {
            ShoppingCart[index].count--
            localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
            if (ShoppingCart[index].count == 0)
                delet(e)
            window.location = './ShoppingCart.html'
            break;
        }
    }
}
//פרטים נוספים
//localStorageשומר את קוד המוצר  ב
//כל פעם בלחיצה על מוצר מעביר אותו לדף פרטי מוצר
function moreDetails() {
    localStorage.setItem('product', event.currentTarget.id)
    window.location = '../details/moreDetails.html'
}
//מחיקת מוצר
//מקבל את קוד המוצר 
// splice מחפש אותו במערך ועושה לו פונקצית 
//שחותכת מהמקום של האינדקס מקום אחד זה פונקציה שחותכת ומשנה את המערך
//מעדכנת את המערך ומרעננת את הדף
function delet(g) {
  let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
  let index=0
  for(;index<ShoppingCart.length && ShoppingCart[index].id!=g;index++);
  ShoppingCart.splice(index,1)
  localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
  window.location = './ShoppingCart.html'
}
//סהכ לתשלום
//מקבלת את מערך המוצרם הנמצאים בל
//ומחשבת לכל מוצר את המחיר שלו כפול הכמות ומוסיפה אותו למחיר הסופי
//ובסוף מציגה על המסך את המחיר הסופי
function allPrice(){
     let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
     let allprice=0
     for(let index=0;index<ShoppingCart.length;index++)
        allprice+=ShoppingCart[index].price*ShoppingCart[index].count
     let h2 = document.createElement("h2");
     h2.innerText="סך הכל לתשלום:  "+allprice+" שח"
     document.body.appendChild(h2);
//   sec.className = "container content-section";
}
//הפעלת הפונקציה
allPrice()
//כפתור לתשלום
// בעת לחיצה ישלח לפונקציה pay 
function buttonPay(){
     let b = document.createElement("button");
     b.innerText="לתשלום"
     document.body.appendChild(b);
      b.addEventListener("click",pay)
//   sec.className = "container content-section";
}
//הפעלת הפונקציה
buttonPay()
//בודקת האם יש מוצרים בסל ומציגה הודעה מתאימה
//בודקת האם המשתמש מחובר ומחזירה הודעה מתאימה
//מוחקת את מה שיש בסל 
//ומעבירה לדף הבית
function pay(){
    let cart=JSON.parse(localStorage.getItem('ShoppingCart'))
    let user=sessionStorage.getItem('user')
    if(!user){
    document.getElementById("user").classList.remove("user");

    }
   else if(!cart || cart.length === 0)
    {
        let d=document.createElement('div')
   document.body.appendChild(d);
   d.innerText="הסל ריק נא בחר מוצר "
   d.className="message hidden"
   d.id="message"
    document.getElementById("message").classList.remove("hidden");
setTimeout(() => closMessage(), 3000);
    }
    else{
   let d1=document.createElement('div')
   document.body.appendChild(d1);
   d1.innerText="!ההזמנה בוצע בהצלחה! המשלוח בדרך אליך "
   d1.className="message hidden"
   d1.id="message"
   document.getElementById("message").classList.remove("hidden");
   setTimeout(() => closMessage(), 2000);
     let ShoppingCart = JSON.parse(localStorage.getItem('ShoppingCart'))
     ShoppingCart=[]
    localStorage.setItem('ShoppingCart', JSON.stringify(ShoppingCart))
    
}
}
//סוגר את ההודה לאחר שתי שניות
function closMessage(){
 document.getElementById("message").classList.add("hidden");
  window.location='../index/index.html'
}
