document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const result = document.getElementById("formResult");

  if (!name || !email || !message) {
    result.style.color = "red";
    result.innerText = "Please fill in all fields.";
    return;
  }

  // Simulated sending
  result.style.color = "green";
  result.innerText = "Your message has been sent successfully! ✅";

  // Reset form
  document.getElementById("contactForm").reset();
});

// FAQ toggle
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isVisible = answer.style.display === "block";
    answer.style.display = isVisible ? "none" : "block";
  });
});