// 1_draw products in home page :
let all_products = document.querySelector('.products')
let products=[
    {
        id:1,
        title:"Creed - Aventus",
        category:"unisex perfume",
        price:350,
        imageURL:"images/CreedAventus1.png",
        count:1
    },
    {
        id:2,
        title:"Bella Vita Luxury",
        category:"men perfume",
        price:95,
        imageURL:"images/Bella_Vita_Luxury1.png",
        count:1
    },
    {
        id:3,
        title:"Carolina Herrera",
        category:"women perfume",
        price:120,
        imageURL:"images/CarolinaHerrera2.png",
        count:1
    },
    {
        id:4,
        title:"Badiah Gold by Junaid",
        category:"unisex perfume",
        price:75,
        imageURL:"images/Badiah_Gold_by_Junaid_Perfumes1.png",
        count:1
    },
    {
        id:5,
        title:"Christmas at Next",
        category:"men perfume",
        price:85,
        imageURL:"images/Christmas_at_Next1.png",
        count:1
    },
    {
        id:6,
        title:"Paco Rabanne",
        category:"women perfume",
        price:135,
        imageURL:"images/PacoRabanne1.png",
        count:1
    },
    {
        id:7,
        title:"Lattafa Qaa'ed EDP",
        category:"unisex perfume",
        price:65,
        imageURL:"images/Lattafa_Qaa_ed_EDP2.png",
        count:1
    },
    {
        id:8,
        title:"Colour Me Gold Homme",
        category:"men perfume",
        price:105,
        imageURL:"images/Colour_Me_Gold_Homme1.png",
        count:1
    },
    {
        id:9,
        title:"Roberto Cavalli",
        category:"women perfume",
        price:110,
        imageURL:"images/roberto-cavali-golden1.png",
        count:1
    }
    
]
 function drawItems(products){
    let all_items_html=products.map(function(item){
        return  `
       <div class="col-12 col-sm-4 mb-4 product_item">
<div class="card product-card">
  <div class="w-100 position-relative" style="height: 250px">
    <img
      src="${item.imageURL}"
      class="product_item_img position-absolute top-0 start-0 end-0 card-img-top product-img w-100 h-100"
      alt="منتج 1"
    />
  </div>
  <div class="card-body m-auto product_item_description">
    <h5 class="card-title mt-1 mb-2 text-capitalize fw-semibold name-product">
      ${item.title}
    </h5>
    <p class="card-text my-1 text-capitalize ">
      price: <span>${item.price}</span>$
    </p>
    <p class="card-text my-1 text-capitalize">
      category: <span>${item.category}</span>
    </p>
    <div class="d-flex gap-3 align-items-center mt-2 product_item_action">
      <span class=" fw-bold favorite_btn"
        ><i class="fas fa-heart fav" onClick="addToFavorite(${item.id})"></i
      ></span>
      <button  class="btn btn-sm btn-warning text-white px-3 py-2 add_to_cart"  onClick="addToCart(${item.id})">
        Add to Cart
      </button>
    </div>
  </div>
</div>
</div>
        `
    }).join('')
     all_products.innerHTML=all_items_html
 }
 drawItems(products)
// _________________________________________________________________________________________________
// // اغلاق وفتح السلة المنتجات
let shoppingCartIcon = document.querySelector('.shopping_cart1   ')

let cartsProducts = document.querySelector('.carts_products')
 shoppingCartIcon.addEventListener('click',opencart)
 function opencart(){
  if(cart_product_div.innerHTML!=''){
    if(cartsProducts.style.display=='block'){
        cartsProducts.style.display='none'
    }else{
        cartsProducts.style.display='block'
    }
  }else{
    if(cartsProducts.style.display=='block'){
      cartsProducts.style.display='none'
  }else{
      cartsProducts.style.display='block'
  }
  }
 }
 // _________________________________________________________________________________________________
// 2_ search :
let search_btn = document.getElementById('btn_search');
let search_select =  document.getElementById('inputSearchDropdown');
let search_input = document.getElementById('inputSearch');


function search_product(){
  const search_input_value = search_input.value.toLowerCase();
  const search_select_value =search_select.value;
  // search by product name:
  if(search_select_value==="Search by Product Name"){
      const filteredProducts_name = products.filter(product => 
    product.title.toLowerCase().indexOf(search_input_value) !=-1
);
drawItems(filteredProducts_name)
  }else{
      // search by product category:
    const filteredProducts_category = products.filter(product => 
      product.category.toLowerCase().indexOf(search_input_value) !=-1
  );
  drawItems(filteredProducts_category)
}
}

search_input.addEventListener('input',search_product)
// _________________________________________________________________________________________________
//3_ logout button :
let logoutBtn =document.querySelector('#logout')
logoutBtn.addEventListener('click',function(){
    localStorage.clear()
    setTimeout(()=>{
         window.location='register.html'
    },1500)
   
})
// _________________________________________________________________________________________________
// //4_  في الصفحة الرئيسية للمنتجات اذا كان المستخدم ليس له حساب عندئذ لا يمكن اضافة الى السلة او المفضلة وبالتالي عندما يضغط ع القلب او زر الاضافة الى السلة يوجهه الى صفحة تسجيل الدخول

let userInfo = document.querySelector ("#user_info")
let userData = document.querySelector ("#user")
let links = document.querySelector(".links")


//    واذا المستخدم له حساب يظهر له معلومات المستخدم وتختفي روابط انشاء حساب وتسجيل الدخول
// والا اذا المستدم ليس له جساب يبقى في صفحة الرئيسية من دون معلومات المستخدم وفقط تظهر الروابط
if (localStorage.getItem("FirstName") && localStorage.getItem("LastName") && localStorage.getItem("Email")){
  links.remove() // document html من html حذف عنصر 
  userInfo.style.display ="flex"  
  userData.innerHTML =`Hello, ${localStorage.getItem("FirstName")} `;
}



let cart_product_div = document.querySelector('.carts_products .carts-products-scroll')
let badge = document.querySelector('.badge')


//  let addItems=[]
// اذا في منجات يجبلي هيدي المنجات بعد ما يحولها من نص الى كائنات والا اذا ما في منتجات يعطي مصفوفة فاضيةlocalStorage بروح ع  

let addItems = localStorage.getItem('productsInCarts')? JSON.parse(localStorage.getItem('productsInCarts')) : [];
let addItems_favorite =localStorage.getItem('productsInFavorite')? JSON.parse(localStorage.getItem('productsInFavorite')) : [];
if(addItems){
   //badge  مع div  يعرض هذه المنجات في الlocalStorage اذا في منتجات في 
   addItems.map((item)=>{
        cart_product_div.innerHTML +=
        `
            <div
                      class="carts_products_item my-1 mb-2 d-flex justify-content-around border rounded-3 px-2 py-2"
                    >
                      <div class="cart-product-info">
                        <p class="product-name ps-2">${item.title}</p>
                        <div class="count-of-product d-flex gap-2">
                          <span class="decreament d-block" onClick="decrementButton(${item.id})"
                            ><i class="fas fa-minus" ></i
                          ></span>
                          <span class="count_product">${item.count}</span>
                          <span class="increament d-block" onClick="incrementButton(${item.id})"
                            ><i class="fas fa-plus"></i
                          ></span>
                        </div>
                      </div>
                      <div class="cart-product-price">
                        <p class="ps-2 product-price">
                          price: <span>${item.price}</span>$
                        </p>
                      </div>
                    </div>
        `
   })
   badge.style.display='block'
   badge.innerHTML=  addItems.length
}else{
   badge.innerHTML= 0
}




// عند محاولة الاضافة الى السلة والمستخدم ليس له حساب يتم توجيه الى صفحة التسجيل الدخول
function addToCart(id){
  if (localStorage.getItem("FirstName") && localStorage.getItem("LastName") && localStorage.getItem("Email")){
  //  عند النقر ع زر الاضافة الى السلة تغير خصائص الزر الى الحذف من السلة
    let products_HTML = document.querySelector(`.products .product_item button[onClick="addToCart(${id})"]`)
   console.log(products_HTML)
   products_HTML.style.background= "linear-gradient(to right,rgb(140, 116, 28), #B8860B) ";
   products_HTML.innerHTML="Remove from Cart"
  //  _____________________________________________________________________________________________________
  //  طالما المستحدم له حساب يحذف الروابط التسجيل الدخول و انشاء حساب ويظهر بيانات المستخدم الذي له حساب
  links.remove() // document html من html حذف عنصر 
    userInfo.style.display ="flex"  
    userData.innerHTML =`Hello, ${localStorage.getItem("FirstName")} `;
  //  ________________________________________________________________________________________________________
  // اضافة العنصر المختار الى السلة 
  let choosenitem = products.find((item)=> item.id===id)
    cart_product_div.innerHTML += 
    `
      <div
                      class="carts_products_item my-1 mb-2 d-flex justify-content-around border rounded-3 px-2 py-2"
                    >
                      <div class="cart-product-info">
                        <p class="product-name ps-2">${choosenitem.title}</p>
                        <div class="count-of-product d-flex gap-2">
                          <span class="decreament d-block" onClick="decrementButton(${choosenitem.id})"
                            ><i class="fas fa-minus"></i
                          ></span>
                           <span class="count_product">1</span>
                          <span class="increament d-block" onClick="incrementButton(${choosenitem.id})"
                            ><i class="fas fa-plus"></i
                          ></span>
                        </div>
                      </div>
                      <div class="cart-product-price">
                        <p class="ps-2 product-price">
                          price: <span>${choosenitem.price}</span>$
                        </p>
                      </div>
                    </div>
    `
 

    addItems=[...addItems,choosenitem] // سينضاف ع المنجات القديمة المنتج الجديد
    // console.log(addItems) //objectالمصفوقة بداخلها منتجات ع شكل 
    // convert object to sting ===> JSON.stringify()
    // convert string to obj ===> JSON.parse()
    localStorage.setItem('productsInCarts',JSON.stringify(addItems))//localstorage يجب يكون القيمة المخزنة string وليس object لذا نحوله الى json string
    let cartProductsLength = document.querySelectorAll('.carts_products .carts-products-scroll .carts_products_item')
    badge.style.display='block'
    badge.innerHTML=  cartProductsLength.length
     //  ________________________________________________________________________________________________________
  }else{
    window.location= "login.html"
  }
}

function incrementButton(id ){
 let  productsInCarts = JSON.parse(localStorage.getItem('productsInCarts'))
 let productsInCarts_after_increament1 = productsInCarts.map((item)=>{
if(item.id===id){
    item.count = item.count + 1;
  }
  return item;
 })

if(productsInCarts_after_increament1){
  localStorage.removeItem('productsInCarts')
   localStorage.setItem('productsInCarts', JSON.stringify(productsInCarts_after_increament1))
   addItems=[...productsInCarts_after_increament1] // سينضاف ع المنجات القديمة المنتج الجديد
  //  console.log( "kkkk"  , addItems)
   cart_product_div.innerHTML =''
   let addItems1 = localStorage.getItem('productsInCarts')? JSON.parse(localStorage.getItem('productsInCarts')) : [];
if(addItems1){
   //badge  مع div  يعرض هذه المنجات في الlocalStorage اذا في منتجات في 
   addItems1.map((item)=>{
        cart_product_div.innerHTML +=
        `
            <div
                      class="carts_products_item my-1 mb-2 d-flex justify-content-around border rounded-3 px-2 py-2"
                    >
                      <div class="cart-product-info">
                        <p class="product-name ps-2">${item.title}</p>
                        <div class="count-of-product d-flex gap-2">
                          <span class="decreament d-block"  onClick="decrementButton(${item.id})"
                            ><i class="fas fa-minus" ></i
                          ></span>
                          <span class="count_product">${item.count}</span>
                          <span class="increament d-block" onClick="incrementButton(${item.id})"
                            ><i class="fas fa-plus"></i
                          ></span>
                        </div>
                      </div>
                      <div class="cart-product-price">
                        <p class="ps-2 product-price">
                          price: <span>${item.price}</span>$
                        </p>
                      </div>
                    </div>
        `
   })
  //  badge.style.display='block'
   badge.innerHTML=   addItems1.length
   shoppingCartIcon.addEventListener('click',opencart)

   }
  }
}


function decrementButton(id ){

  let  productsInCarts = JSON.parse(localStorage.getItem('productsInCarts'))
  let productsInCarts_after_increament1 = productsInCarts.map((item)=>{
 if(item.id===id){
     if(item.count > 1){
     
      item.count = item.count - 1; 
     }else{
      item.count = 0;
     }
     
   }  
   return item;

  })
  let product_decreament =productsInCarts_after_increament1.filter((item)=>item.count!=0)
  console.log(product_decreament)
 if(product_decreament){
   localStorage.removeItem('productsInCarts')
    localStorage.setItem('productsInCarts', JSON.stringify(product_decreament))
    addItems=[...product_decreament] // سينضاف ع المنجات القديمة المنتج الجديد
    cart_product_div.innerHTML =''
    let addItems1 = localStorage.getItem('productsInCarts')? JSON.parse(localStorage.getItem('productsInCarts')) : [];
 if(addItems1){
    //badge  مع div  يعرض هذه المنجات في الlocalStorage اذا في منتجات في 
    addItems1.map((item)=>{
         cart_product_div.innerHTML +=
         `
             <div
                       class="carts_products_item my-1 mb-2 d-flex justify-content-around border rounded-3 px-2 py-2"
                     >
                       <div class="cart-product-info">
                         <p class="product-name ps-2">${item.title}</p>
                         <div class="count-of-product d-flex gap-2">
                           <span class="decreament d-block"  onClick="decrementButton(${item.id})"
                             ><i class="fas fa-minus" ></i
                           ></span>
                           <span class="count_product">${item.count}</span>
                           <span class="increament d-block" onClick="incrementButton(${item.id})"
                             ><i class="fas fa-plus"></i
                           ></span>
                         </div>
                       </div>
                       <div class="cart-product-price">
                         <p class="ps-2 product-price">
                           price: <span>${item.price}</span>$
                         </p>
                       </div>
                     </div>
         `
    })
    // badge.style.display='block'
   badge.innerHTML=   addItems1.length
   shoppingCartIcon.addEventListener('click',opencart)
    }
   }
 }





// عند محاولة الضغط ع القلب الذي يمثل المفضلة اذا ليس له حساب ينتقل الى صفحة تسجيل الدخول
function addToFavorite(id){
  if (localStorage.getItem("FirstName") && localStorage.getItem("LastName") && localStorage.getItem("Email")){
    // عند الضط ع القلب يتم تغير لونه واضافته الى قائمة المفضلة في localstorage
    let products_favorite_HTML = document.querySelector(`.favorite_btn .fav[onClick="addToFavorite(${id})"]`)
    // console.log(products_favorite_HTML)
    products_favorite_HTML.style.color="#d4af37"
    let choosenitem_fav = products.find((item)=> item.id===id)
    addItems_favorite=[...addItems_favorite,choosenitem_fav] 
    localStorage.setItem('productsInFavorite',JSON.stringify(addItems_favorite))
    // ________________________________________________________________________________________________________
    // 'طالما المستخدم له حساب يحذف الروابط ويظهر بيانات الحساب 
    links.remove() // document html من html حذف عنصر 
    userInfo.style.display ="flex"  
    userData.innerHTML =`Hello, ${localStorage.getItem("FirstName")} `;
    // ________________________________________________________________________________________________________
  }else{
    window.location= "login.html"
  }
}
// _________________________________________________________________________________________________
 



 









