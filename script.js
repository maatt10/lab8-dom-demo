//include here all the ids

const title = document.getElementById("title");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const output = document.getElementById("output");

//querySelector
const description = document.querySelector(".description");
const button = document.querySelector("#btnClick");

//event handler

button.addEventListener("click", function() {
    //visual content
    button.textContent = "Clicked!";

    let name = nameInput.value;
    //let age = ageInput.value;
    let age = Number(ageInput.value);

    output.innerHTML = "<p style='color: blue;'> Button was clicked! </p>";


    //loose equality
    if (age == 18) {
        output.innerHTML += "<p style='color: green;'> You are an adult! </p>";
    }
    else {
        output.innerHTML += "<p style='color: red;'> You are a minor! </p>";
    }

    //strict equality
    if (age === 18) {
        output.innerHTML += "<p style='color: green;'> You are an adult! (STRICT) </p>";
    }
    else {
        output.innerHTML += "<p style='color: red;'> You are a minor! (STRICT) </p>";
    }

    if(name != ""){
        output.innerHTML += "<p style='color: purple;'> Hello, " + name + "! You are " + age + " years old.</p>";
    }
    else{
        output.innerHTML += "<p style='color: orange;'> Please enter your name! </p>";
    }
});