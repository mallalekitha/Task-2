const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");
    const successMsg = document.getElementById("successMsg");

    clearErrors();

    if (name.value.trim() === "") {
        showError(name, "Name is required");
        valid = false;
    }

    if (email.value.trim() === "") {
        showError(email, "Email is required");
        valid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, "Invalid email format");
        valid = false;
    }

    if (phone.value.trim() === "") {
        showError(phone, "Phone number is required");
        valid = false;
    }

    if (message.value.trim() === "") {
        showError(message, "Message is required");
        valid = false;
    }

    if (valid) {
        successMsg.textContent = "Message sent successfully!";
        form.reset();
    }
});

function showError(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });
}

function isValidEmail(email) {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return pattern.test(email);
}
