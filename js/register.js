let inputFirstName = document.querySelector("#inputFirstName")
let inputLastName = document.querySelector("#inputLastName")
let inputEmail = document.querySelector("#inputEmail")
let inputPassword = document.querySelector("#inputPassword")


let register_btn = document.querySelector("#sign_up")


register_btn.addEventListener ("click" , function (e){
    //  preventDefault المطوريين الذبن عملوا زر سبمنت برمجوه ع ان يعمل ريفرش للصفحة بشكل تلقائي  وهذا عم يمنعني ان انتقل لصفحة الدخول لحل هذه المشكلة يجب ان امنع عمل ريفرش للصفحة عند الضغط ع زر سبمنت من خلال  
    e.preventDefault() // لما اعمل سبمنت الويندوز يعمل ريفرش بشكل تلقائي  فالحل هو كذا  هذا الامر يمنع اعمل ريفرش للصفحة 
    if (inputFirstName.value==="" || inputLastName.value==="" || inputEmail.value ==="" || inputPassword.value ===""){
        alert("please fill data")
    } else {
        localStorage.setItem("FirstName" , inputFirstName.value);
        localStorage.setItem("LastName" , inputLastName.value);
        localStorage.setItem("Email" , inputEmail.value); 
        localStorage.setItem("Password" , inputPassword.value); 
        alert("Account created successfuly!")
        setTimeout ( () => {
            window.location = "login.html" // بعد مدة ثانية ونص سوف ينقلي لصفحة الدخول 
        } , 1500)
    }
})

