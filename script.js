const passwordArea = document.getElementById("passwordInputBox");
const confirmPasswdBox = document.getElementById("confirmPasswdBox")
const secondBox = document.getElementById("secondBox");
const firstBox = document.getElementById("firstBx");
const thirdBox = document.getElementById("thirdBx");
const createPasswdBtn = document.getElementById("createPasswdBtn")  
const letterRegex = /[a-zA-Z]/;             
const numberOrSpecialRegex = /[\d#?!&]/;
passwordArea.addEventListener("input", () => {
    const passValue = passwordArea.value;
   if(letterRegex.test(passValue)){
    secondBox.style.backgroundColor = "#11ff00"
    secondBox.innerHTML = `<i class="ri-check-fill"></i>`
   }else{
    secondBox.style.backgroundColor = "#ffffff"
    secondBox.innerHTML = ""
   }
   
   if(passValue.length >= 10){
    firstBox.style.backgroundColor = "#11ff00"
    firstBox.innerHTML = `<i class="ri-check-fill"></i>`
   }else{
    firstBox.innerHTML = ""
    firstBox.style.backgroundColor = "#ffffff"
   }
  
   if(numberOrSpecialRegex.test(passValue)){
    thirdBox.style.backgroundColor = "#11ff00"
    thirdBox.innerHTML = `<i class="ri-check-fill"></i>`
   }else{
    thirdBox.style.backgroundColor = "#ffffff"
    thirdBox.innerHTML = ""
   }
   if(passValue.length === 0){
    secondBox.style.backgroundColor = "#ffffff"
    firstBox.style.backgroundColor = "ffffff"
    thirdBox.style.backgroundColor = "#ffffff"
   }
})
 
createPasswdBtn.addEventListener("click", () => {
    const passwordValue = passwordArea.value;
    let valid = true;
            // Check if the password has a letter
            if(!letterRegex.test(passwordValue)) {
                secondBox.style.backgroundColor = "red";
                secondBox.innerHTML = `<i class="ri-close-circle-line"></i>`
                valid = false;
            }
            // Check if the password has a number or special character
            if(!numberOrSpecialRegex.test(passwordValue)) {
                thirdBox.style.backgroundColor = "red";
                thirdBox.innerHTML = `<i class="ri-close-circle-line"></i>`
                valid = false;
            }
             // Check if the password length is at least 10 characters
            if(passwordValue.length < 10){
                firstBox.style.backgroundColor = "red";
                firstBox.innerHTML = `<i class="ri-close-circle-line"></i>` 
                valid = false;
            }
            if(valid){
                alert(`"${passwordValue}" Password is valid!`);
            }else{
                alert("Password does not meet the criteria.");
            }
})


confirmPasswdBox.addEventListener("input", () => {
    const borderColor = confirmPasswdBox.value === "" ? "#ffffff" :
        confirmPasswdBox.value === passwordArea.value ? "#11ff00" : "red";

    confirmPasswdBox.style.borderColor = borderColor;
});

