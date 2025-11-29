
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("numberInput");
    const button = document.getElementById("findBtn");
    const result = document.getElementById("result");

    // * Event listener for button click *
    button.addEventListener("click", () => {
        const values = input.value.split(","); // * Split string by commas *
        const numbers = values.map(v => parseFloat(v.trim())).filter(v => !isNaN(v)); // * Convert to numbers and remove invalid entries *

        if (numbers.length === 0) {
            result.textContent = "Please enter at least one valid number!";
            return;
        }

        const largest = Math.max(...numbers); // * Find the largest number using spread operator *

        result.textContent = `The largest number is: ${largest}`;
    });
});
