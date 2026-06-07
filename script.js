const form = document.getElementsByClassName("form")[0];
const email = document.getElementById("userEmail");
const error = document.getElementsByClassName("error")[0];
const successContainer = document.getElementsByClassName("successContainer")[0];
const container = document.getElementsByClassName("container")[0];
const submittedEmail = document.getElementsByClassName("submittedEmail")[0];


function emailValidate(){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === "" || !emailRegex.test(email.value)){
        error.textContent = " Valid email required";
        email.classList.add("active");
        return false;
    }

    error.textContent = "";
    email.classList.remove("active");
    return true;
}

email.addEventListener("input",()=>{
    emailValidate();
})


form.addEventListener("submit",(e)=>{
    e.preventDefault();

    if(emailValidate()){
        successContainer.style.display = "flex";
        container.style.display = "none";

        submittedEmail.textContent = email.value;
    }
})