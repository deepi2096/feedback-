document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").innerText =
        "Thank you for your feedback!";

    this.reset();
});