 //טופס הרשמה
 // localStorage מקבל את כל הפרטים שהמשתמש הכניס ושומר אותם ב
 function saveuser() {
  event.preventDefault()
  let email = document.getElementById('email').value
  let name = document.getElementById('name').value
  let password = document.getElementById('password').value
  let js = JSON.stringify({ name: name, password: password })
  let flag = false
  for (let index = 0; index < localStorage.length; index++) {
    let mail = localStorage.key(index)
    if (mail == email) {
      alert("המייל כבר קיים נסה אחר")
      flag = true
    }
  }
   if (!isValidEmail(email)) {
    alert("כתובת המייל אינה תקינה");
    return;
  }
  if (!isValidPassword(password)) {
    alert("הסיסמא קצרה מידי");
    return;
  }
  if (flag == false){
    localStorage.setItem(email, js)
     let er = name
        // sessionStorage שומר את השם של המשתמש ב 
        sessionStorage.setItem('user'," היי  "+ er+":)") 
         let d1=document.createElement('div')
   document.body.appendChild(d1);
   d1.innerText="נרשמת בהצלחה!"
   d1.className="message hidden"
   d1.id="message"
   document.getElementById("message").classList.remove("hidden");
   setTimeout(() => closMessage(), 2000);
        //מסתיר את טופס ההרשמה
         document.getElementById("user").classList.add("user")
  }
}
//טופס התחברות
//מקבל את כל מה שהמשתמש הכניס ובודק האם הוא קיים
//אם קיים מציג את  השם וחוזר לדף ממנו הגיע
//ואם לא מעביר אותו לטופס הרשמה    
function getuser() {
  event.preventDefault()
  let arre
  let flag=false
  let email = document.getElementById('email1').value
  let password = document.getElementById('password1').value
 if (!isValidEmail(email)) {
    alert("כתובת המייל אינה תקינה");
    return;
  }
  if (!isValidPassword(password)) {
    alert("הסיסמא קצרה מידי ");
    return;
  }
  let index
  for ( index = 0; index < localStorage.length && localStorage.key(index)!=email; index++) ;
if(index==localStorage.length){
      // alert("אינך קיים במערכת אנא ארשם בתודה")
       nohide()
       document.getElementById('email').value=email
       document.getElementById('password').value=password
}
    else {
     let mail = localStorage.key(index)
      let a = localStorage.getItem(mail)
      mail = JSON.parse(a)
       if (mail.password == password) {
        let er = mail.name
        debugger
        // sessionStorage שומר את השם של המשתמש ב 
        sessionStorage.setItem('user'," היי  "+ er+":)") 
       document.getElementById("user").classList.add("user")
      window.location="../allStore/store.html"

      }
      else
      alert("הסיסמא שגויה נסה שוב")
    }
  }
  //סוגר את ההודה לאחר שתי שניות
function closMessage(){
 document.getElementById("message").classList.add("hidden");
 debugger
//  window.history.back()
window.location=window.location
}
//הסתרת טופס ההרשמה והצגת טופס ההתחברות
function toggleForms() {
  const signupForm = document.getElementById('signup-form'); // טופס הרשמה
  const authForm = document.getElementById('auth-form');     // טופס התחברות
// הצגת טופס ההרשמה
  signupForm.classList.add('hidden'); // הסרת המחלקה hidden מהטופס כדי להציג אותו
  // הסתרת טופס ההתחברות
  authForm.classList.add('hiddenone'); // הוספת המחלקה hidden כדי להסתיר את טופס ההתחברות
  authForm.classList.remove('hidden'); // הוספת המחלקה hidden כדי להסתיר את טופס ההתחברות
}
//הסתרת טופס ההתחברות והצגת טופס ההרשמה
function nohide() {
  const signupForm = document.getElementById('signup-form'); // טופס הרשמה
  const authForm = document.getElementById('auth-form');     // טופס התחברות
  // הצגת טופס ההרשמה
  signupForm.classList.remove('hidden'); // הסרת המחלקה hidden מהטופס כדי להציג אותו
  // הסתרת טופס ההתחברות
  authForm.classList.remove('hiddenone'); // הוספת המחלקה hidden כדי להסתיר את טופס ההתחברות
  authForm.classList.add('hidden'); // הוספת המחלקה hidden כדי להסתיר את טופס ההתחברות
}

//sessionStorage שומר ב 
// על איזה קטגוריה המשתמש בחר 
//ומעביר אותו לדף של המוצרים
function createCards(cat){
sessionStorage.setItem('cat',cat)
 window.location='../allStore/store.html'
}
//ומעביר אותו לדף של הסל קניות
 function ShoppingCart(){
   window.location='../ShoppingCart/ShoppingCart.html'
 }
 //ומעביר אותו לדף הבית
function home(){
 window.location='../index/index.html'
}
//ומעביר אותו לדף של האודות
function about(){
   window.location='../about/about.html'
}
//ומעביר אותו לדף של המועדפים
function love(){
  window.location='../love/love.html'
} 
//ומעביר אותו לדף של ההגדרות האשיות
function setting(){
   window.location='../setting/setting.html'
}
//ומעביר אותו לטופס  של ההתחברות
 function login(){
    let userName=sessionStorage.getItem("user")
    if(userName==null)
    document.getElementById("user").classList.remove("user");
    
}
//מציג את שם המשתמש על המסך
  function userName(){
   let n= sessionStorage.getItem('user')
  document.querySelector('h3').innerText+=n
  }
   userName()
 //משנה גודל כתב
 function fontSize(size){
  sessionStorage.setItem('fontSize',size)
   document.body.getElementsByTagName('header')[0].style.fontSize=size
 }
//משנה צבע רקע
function changeBackColor(color) {
  sessionStorage.setItem('backgroundColor',color)
  document.body.getElementsByTagName('header')[0].style.backgroundColor=color
 }
 //משנה צבע גופן
 function fontColor(color){
   sessionStorage.setItem('fontColor',color)
    document.body.getElementsByTagName('header')[0].style.color=color
 }
 //בוק האם המשתמש הכניס הגדרות ואם כן מציג אותם
 if(sessionStorage.getItem('backgroundColor'))
 document.body.getElementsByTagName('header')[0].style.backgroundColor = sessionStorage.getItem('backgroundColor')
if(sessionStorage.getItem('fontColor'))
   document.body.getElementsByTagName('header')[0].style.color=sessionStorage.getItem('fontColor')
  if(sessionStorage.getItem('fontSize'))
    document.body.getElementsByTagName('header')[0].style.fontSize= sessionStorage.getItem('fontSize');
  
  function isValidEmail(email) {
  // בדיקת תקינות בסיסית של מייל
  const re = /^[\w\.\-]+@[a-zA-Z\d\.\-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
}
// בדיקת תקינות סיסמה
function isValidPassword(password) {
  return password.length >= 8;
}

