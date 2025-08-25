const circles = document.querySelectorAll('.circle');
const title = document.getElementById('emotion-title');
const desc = document.getElementById('emotion-description');
const finishBtn = document.getElementById('finish-btn');

const emotionInfo = {
  Joy: "Joy is a feeling of great pleasure and happiness. It can make you smile, laugh, and feel more connected to others.",
  Sadness: "Sadness is a natural emotion that often follows loss or disappointment. It helps you reflect and heal.",
  Anger: "Anger is a powerful emotion triggered by feeling hurt, threatened, or frustrated. It can motivate change if handled well.",
  Fear: "Fear is the emotion that warns us of danger. It protects us, but too much fear can limit our growth.",
  Love: "Love is a deep feeling of care, affection, and connection. It brings warmth and meaning to our lives."
};

circles.forEach(circle => {
  circle.addEventListener('click', () => {
    circles.forEach(c => c.classList.remove('active'));
    circle.classList.add('active');

    const emotion = circle.getAttribute('data-emotion');
    title.textContent = emotion;
    desc.textContent = emotionInfo[emotion];
    finishBtn.style.display = "block";
  });
});
function handleFeeling() {
  const selected = document.getElementById("feeling-select").value;
  const result = document.getElementById("feeling-result");

  switch (selected) {
    case "happy":
      result.textContent = "Yay! Keep spreading your joy 🌟";
      break;
    case "sad":
      result.textContent = "It's okay to feel sad. Be kind to yourself 💖";
      break;
    case "angry":
      result.textContent = "Take a deep breath. You're stronger than anger 💪";
      break;
    case "scared":
      result.textContent = "You’re not alone. Fear passes 🌈";
      break;
    case "calm":
      result.textContent = "That's wonderful! Stay peaceful 🧘‍♀️";
      break;
    default:
      result.textContent = "Please select how you're feeling.";
  }
}
// وظيفة زر Finish
finishBtn.addEventListener('click', () => {
  // إعادة النصوص الافتراضية
  title.textContent = "Click a feeling";
  desc.textContent = "Choose an emotion from the left to see the explanation.";

  // إخفاء زر Finish
  finishBtn.style.display = "none";

  // إزالة حالة active من أي دائرة
  circles.forEach(c => c.classList.remove('active'));
});