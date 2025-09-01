let InputEmail = document.querySelector("#InputEmail")
let InputPassword = document.querySelector("#InputPassword")

let loginBtn = document.querySelector("#sign_in")



let getUserEmail = localStorage.getItem("Email")
let getUserPassword = localStorage.getItem("Password")

loginBtn.addEventListener ("click" , function(e){
    e.preventDefault()
    if (InputEmail.value==="" || InputPassword.value===""){
        alert("please fill data ")
    } else {
        if ( (getUserEmail && getUserEmail.trim() === InputEmail.value.trim() && getUserPassword && getUserPassword.trim() === InputPassword.value.trim() )  )
        {
            setTimeout ( () => {
                window.location = "index.html"
            } , 1500)
        } else {
            alert("username or password is wrong ")
        }
    }
})



