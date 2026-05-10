const gender = document.querySelector(".gender");
const fullnameInput = document.querySelector(".fullname");
const emailInput = document.querySelector(".email");
const phoneInput = document.querySelector(".phone");
const generatorBtn = document.querySelector(".generator");

const generator = () => {
    fetch("https://randomuser.me/api")
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            
            const result = data.results[0];
            console.log(result);

            if(result.gender === "male"){
                gender.innerHTML = "male"
            }
            else{
                gender.innerHTML = "female";
            }
            
            fullnameInput.value = `${result.name.first} ${result.name.last}`
            emailInput.value = result.email;
            phoneInput.value = result.phone;
            
        })
}

generatorBtn.addEventListener("click", generator);