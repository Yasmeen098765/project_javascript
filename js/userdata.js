let userInfo = document.querySelector ("#user_info")
let userData = document.querySelector ("#user")
let links = document.querySelector(".links")

// 1_
//    واذا المستخدم له حساب يظهر له معلومات المستخدم وتختفي روابط انشاء حساب وتسجيل الدخول
// والا اذا المستدم ليس له جساب يبقى في صفحة الرئيسية من دون معلومات المستخدم وفقط تظهر الروابط
if (localStorage.getItem("FirstName") && localStorage.getItem("LastName") && localStorage.getItem("Email")){
  links.remove() // document html من html حذف عنصر 
  userInfo.style.display ="flex"  
  userData.innerHTML =`Hello, ${localStorage.getItem("FirstName")} `;
}
// _________________________________________________________________________________________________
//2_ logout button :
let logoutBtn =document.querySelector('#logout')
logoutBtn.addEventListener('click',function(){
    localStorage.clear()
    setTimeout(()=>{
         window.location='register.html'
    },1500)
   
})
// _________________________________________________________________________________________________
