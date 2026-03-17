let form = document.querySelector("form");
let emailInput = document.getElementById("email-input");
let errorIcon = document.querySelector(".error-icon");
let errorMsg = document.getElementById("customError");

form.addEventListener("submit", function (e){
  e.preventDefault();
  let emailValue = emailInput.value.trim();

  if (!validateEmail(emailValue)){
    errorIcon.style.display = "block";
    errorMsg.style.display = "block";
    emailInput.style.outline = "solid red 0.19rem;";
  } else{
    errorIcon.style.display = "none";
    errorMsg.style.display = "none";
    emailInput.style.outline = "";
    form.submit();
  }
});

function validateEmail(email){
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
