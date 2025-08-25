const submitBtn = document.getElementById('submitBtn');
const resultDiv = document.getElementById('result');

submitBtn.addEventListener('click', () => {
  const form = document.getElementById('quizForm');
  const formData = new FormData(form);
  
  // تحويل القيم إلى مصفوفة أرقام
  const answers = [];
  for (let i = 1; i <= 5; i++) {
    const val = formData.get('q' + i);
    if (val === null) {
      resultDiv.textContent = "Please answer all questions before submitting.";
      return;
    }
    answers.push(parseInt(val));
  }

  // تحليل النتائج بناءً على كل إجابة
  let messages = [];
  
  answers.forEach((val, index) => {
    switch(index) {
      case 0:
        if(val >= 2) messages.push("Feeling sad without reason is affecting you.");
        break;
      case 1:
        if(val >= 2) messages.push("Anxiety about small things is noticeable.");
        break;
      case 2:
        if(val >= 2) messages.push("You might be losing interest in things you love.");
        break;
      case 3:
        if(val >= 2) messages.push("Low energy or tiredness is significant.");
        break;
      case 4:
        if(val >= 2) messages.push("Avoiding social interaction is affecting your life.");
        break;
    }
  });

  // تحديد رسالة نهائية
  let finalMessage = "";
  if(messages.length === 0) {
    finalMessage = "Your emotional state seems stable. Keep it up! 🌟";
  } else if(messages.length <= 2) {
    finalMessage = "Some concerns detected:\n- " + messages.join("\n- ");
  } else if(messages.length <= 4) {
    finalMessage = "Moderate emotional concerns:\n- " + messages.join("\n- ");
  } else {
    finalMessage = "Significant emotional concerns:\n- " + messages.join("\n- ") + "\nConsider consulting a professional ❤️‍🩹";
  }

  resultDiv.textContent = finalMessage;
});