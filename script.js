
// Welcome Button

let button = document.getElementById("welcomeBtn");

if (button) {
    button.addEventListener("click", function() {
        alert("Welcome to my portfolio website!");
    });
}


// Contact Form

let form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        let email = document.getElementById("email").value;

        let message = document.getElementById("message").value;

        if (name.trim() === "" ||
            email.trim() === "" ||
            message.trim() === "") {

            alert("Please fill all fields!");

        } else {

            alert("Thank you " + name + "! Your form is ready.");

            form.reset();

        }

    });

}
