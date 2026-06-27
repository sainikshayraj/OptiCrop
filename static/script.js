document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const button = document.querySelector("button");

    form.addEventListener("submit", function (event) {

        const inputs = document.querySelectorAll("input");

        for (let input of inputs) {

            if (input.value.trim() === "") {
                alert("Please fill all fields.");
                event.preventDefault();
                return;
            }

            if (parseFloat(input.value) < 0) {
                alert("Values cannot be negative.");
                event.preventDefault();
                return;
            }
        }

        button.innerHTML = "⏳ Predicting...";
        button.disabled = true;
    });

});