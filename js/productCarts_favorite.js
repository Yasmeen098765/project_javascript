// badge :
let badge = document.querySelector('.badge')

let addItems_productsCarts = localStorage.getItem('productsInCarts')? JSON.parse(localStorage.getItem('productsInCarts')) : [];
let addItems_favorite =localStorage.getItem('productsInFavorite')? JSON.parse(localStorage.getItem('productsInFavorite')) : [];
console.log(addItems_favorite)
if(addItems_productsCarts){
   badge.style.display='block'
   badge.innerHTML=  addItems_productsCarts.length
}else{
    badge.innerHTML= 0
}
let totalPrice = document.querySelector(".totalPrice_span")
//______________________________________________________________________________________________
// حساب السعر الاجمالي للمنتجات في السلة 
function total_price(){
    let products =addItems_productsCarts
    let sum=0;
   
    if(products.length!=0){
        products.map((item)=>{
       sum+= item.price * item.count
    })
       totalPrice.innerHTML=sum; 
    }else{
        totalPrice.innerHTML=sum; 
    }
}
total_price()
//______________________________________________________________________________________________
// رسم المنتجات الموجودة في المفضلة:
let all_products_favorite = document.querySelector('.products_favorite')

if(addItems_favorite){
    drawFavoriteProducts(addItems_favorite)
}else{
    alert('not products in favorite' )
}

function  drawFavoriteProducts(products){
    let all_items_html=products.map(function(item){
     return  `
         <div
              class="col-12 col-sm-4 mb-3"
              style="margin-left: -12px; width: 30%"
            >
              <div class="card product-card">
                <div class="w-100 position-relative" style="height: 250px">
                  <img
                    src="${item.imageURL}"
                    class="position-absolute top-0 start-0 end-0 card-img-top product-img w-100 h-100"
                    alt="منتج 1"
                  />
                </div>
                <div class="card-body m-auto text-center">
                  <h5 class="card-title mt-1 mb-2 text-capitalize fw-semibold">
                   ${item.title}
                  </h5>
                  <p class="card-text my-1 text-capitalize">
                    category: <span>${item.category}</span>
                  </p>
                  <div
                    class="d-flex gap-3 justify-content-center align-items-center mt-2"
                  >
                    <span class=" fw-bold"
                      ><i class="fas fa-heart heart2" onClick="removeFromFavorite(${item.id})"></i
                    ></span>
                  </div>
                </div>
              </div>
            </div>
        `
    }).join('')

    all_products_favorite.innerHTML=all_items_html
 }
 //______________________________________________________________________________________________
// رسم المنجات الموجودة في السلة
let all_products = document.querySelector('.carts-products')

if(addItems_productsCarts){
    drawCartProducts(addItems_productsCarts)
}else{
    alert('not products in cart' )
}

function  drawCartProducts(products){
    let all_items_html=products.map(function(item){
     return    `
          <div
              class="carts-products-item border rounded-1 row p-2 mb-4"
              style="width: 48%"
            >
              <div
                class="col-3 d-flex justify-content-start align-items-center p-0 m-0"
              >
                <img
                  src="${item.imageURL}"
                  class="top-0 start-0 end-0 card-img-top product-img rounded-3"
                  style="width: 100px; height: 100px"
                  alt="منتج 1"
                />
              </div>
              <div class="col-9 carts-products-item-info ps-4 py-2">
                <h5 class="my-1 mb-2 text-capitalize fw-semibold text-warning">
                  ${item.title}
                </h5>
                <p class="my-2 text-capitalize fw-medium text-white1">
                  category: <span>${item.category}</span>
                </p>
                <p class="my-2 mb-3 text-capitalize fw-medium text-white1">
                  price: <span>${item.price}</span>$
                </p>
                
                <div class="d-flex gap-5 align-items-center mt-2 h-auto">
                  <div class="count-of-product d-flex top-50 gap-2">
                    <span class="decreament d-block" onClick="decrementButton(${item.id})"
                      ><i class="fas fa-minus"></i
                    ></span>
                    <span class="count_product">${item.count}</span>
                    <span class="increament d-block"  onClick="incrementButton(${item.id})"
                      ><i class="fas fa-plus"></i
                    ></span>
                  </div>
                  <button class="btn btn-sm btn-warning text-white px-2 py-2 remove_from_cart" onClick="removeFromCart(${item.id})">
                    Remove from Cart
                  </button>
              </div>
            </div>
        </div>
        `
    }).join('')

     all_products.innerHTML=all_items_html
     total_price()
 }
//______________________________________________________________________________________________
// تزويد من كمية المنتجات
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
      addItems_productsCarts=[...productsInCarts_after_increament1] // سينضاف ع المنجات القديمة المنتج الجديد
      all_products.innerHTML =''
      drawCartProducts(addItems_productsCarts)

      badge.innerHTML=   addItems_productsCarts.length
     } 
     total_price()
}
//______________________________________________________________________________________________
// تنقيص من كمية المنتج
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
    // console.log(product_decreament)
   if(product_decreament){
     localStorage.removeItem('productsInCarts')
      localStorage.setItem('productsInCarts', JSON.stringify(product_decreament))
      addItems_productsCarts=[...product_decreament] // سينضاف ع المنجات القديمة المنتج الجديد
      all_products.innerHTML =''
      drawCartProducts(addItems_productsCarts)

      badge.innerHTML= addItems_productsCarts.length
     }
     checkFoundProductInCarts()
     total_price()

}
//______________________________________________________________________________________________
// التحقق من ان السلة لا تحتوي ع منتجات
function checkFoundProductInCarts(){
    let checkFoundProductsInCarts =localStorage.getItem('productsInCarts')? JSON.parse(localStorage.getItem('productsInCarts')) : [];
    let msg = document.querySelector('.msg')
    console.log(msg)
    
    if(checkFoundProductsInCarts.length==0){
      console.log(checkFoundProductsInCarts.length ,"block")
       msg.style.display="block"
    }
   
}
checkFoundProductInCarts()
//______________________________________________________________________________________________
// التحقق من ان المفضلة لا تحتوي ع منتجات
function checkFoundProductInfavorite(){
    let checkFoundProductsInFavorite =localStorage.getItem('productsInFavorite')? JSON.parse(localStorage.getItem('productsInFavorite')) : [];
    let msg2 = document.querySelector('.msg2')
    // console.log(msg2)
    
    if(checkFoundProductsInFavorite.length==0){
       msg2.style.display="block"
    }
   
}
checkFoundProductInfavorite()
//______________________________________________________________________________________________
// حذف منتج من السلة
 function removeFromCart(id){
    let products=JSON.parse(localStorage.getItem('productsInCarts'))
   let produtsAfterRemove= products.filter((item)=>{return item.id!=id })
   if(produtsAfterRemove){
   localStorage.removeItem('productsInCarts')
    localStorage.setItem('productsInCarts', JSON.stringify(produtsAfterRemove))
    all_products.innerHTML =''
    drawCartProducts(produtsAfterRemove)
    badge.innerHTML=  produtsAfterRemove.length
   }else{
    badge.innerHTML= 0;
   }
   checkFoundProductInCarts()
 }
//______________________________________________________________________________________________
//  حذف المنتج من المفضلة :
function removeFromFavorite(id){
  let products=JSON.parse(localStorage.getItem('productsInFavorite'))
 let FavprodutsAfterRemove= products.filter((item)=>{return item.id!=id })
 if(FavprodutsAfterRemove){
 localStorage.removeItem('productsInFavorite')
  localStorage.setItem('productsInFavorite', JSON.stringify(FavprodutsAfterRemove))
  all_products_favorite.innerHTML =''
  drawFavoriteProducts(FavprodutsAfterRemove)


 }
 checkFoundProductInfavorite()

}
//______________________________________________________________________________________________




 
