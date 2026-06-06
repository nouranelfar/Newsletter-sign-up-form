const form = document.getElementsByClassName("form")[0];
const email = document.getElementById("userEmail");
const error = document.getElementsByClassName("error")[0];
const successContainer = document.getElementsByClassName("successContainer")[0];
const container = document.getElementsByClassName("container")[0];

function emailValidate(){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === ""){
        error.textContent = " Valid email required";
        email.style.borderColor = "hsl(4, 100%, 67%)";
        email.style.backgroundColor = "hsl(4, 100%, 67% , 10%)";
        email.style.color = "hsl(4, 100%, 67%)";
        return false;
    }

    if(!emailRegex.test(email.value)){
        error.textContent = " Valid email required";
        email.style.borderColor = "hsl(4, 100%, 67%)";
        email.style.backgroundColor = "hsl(4, 100%, 67% , 10%)";
        email.style.color = "hsl(4, 100%, 67%)";
        email.value = "";
        return false;
    }

    email.style.borderColor = "";
    email.style.color = "";
    error.textContent = "";
    return true;
}


form.addEventListener("submit",(e)=>{
    e.preventDefault();

    if(emailValidate()){
        successContainer.style.display = "flex";
        container.style.display = "none";
    }
})