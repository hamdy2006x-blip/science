// science.js

const emotions = [
  {
    title: "Joy",
    image: "images/joy.jpg",
    class: "positive",
    text: "Joy releases endorphins and serotonin, chemicals that improve mood, reduce pain, and support immune health. It lowers stress hormones and improves heart function. Long-term joy can increase lifespan and reduce risk of mental health disorders. A joyful person is more resilient, optimistic, and socially connected."
  },
  {
    title: "Sadness",
    image: "images/sadness.jpg",
    class: "negative",
    text: "Sadness can cause fatigue, low energy, and weakened immune function. It may lead to appetite changes and disrupt sleep. Chronic sadness is associated with depression, which affects the brain and body long-term, increasing the risk of illness. But expressing sadness can also lead to healing and emotional clarity."
  },
  {
    title: "Anger",
    image: "images/anger.jpg",
    class: "negative",
    text: "Anger raises heart rate and blood pressure, releasing stress hormones like cortisol and adrenaline. Repeated anger can increase the risk of heart disease, weaken the immune system, and cause muscle tension. Managing anger through healthy outlets is essential for emotional and physical well-being."
  },
  {
    title: "Fear",
    image: "images/fear.jpg",
    class: "negative",
    text: "Fear activates the fight-or-flight response, flooding the body with adrenaline. It sharpens senses and quickens the heartbeat. Chronic fear can cause anxiety disorders, sleep problems, and digestive issues. However, fear is a survival mechanism and can be helpful when controlled."
  },
  {
    title: "Love",
    image: "images/love.jpg",
    class: "positive",
    text: "Love triggers the release of oxytocin, dopamine, and serotonin — chemicals that promote happiness and bonding. It reduces stress, boosts immune function, and promotes heart health. Loving relationships are linked to lower mortality and improved mental health."
  },
  {
    title: "Gratitude",
    image: "images/gratitude.jpg",
    class: "positive",
    text: "Gratitude boosts dopamine and serotonin, creating long-lasting happiness. It lowers blood pressure, improves sleep, and increases resilience. Practicing gratitude daily has been shown to reduce depression, stress, and even improve heart health and relationships."
  }
];

let currentIndex = 0;

function nextEmotion() {
  currentIndex = (currentIndex + 1) % emotions.length;
  const emotion = emotions[currentIndex];

  document.querySelector('.emotion-image').src = emotion.image;
  document.querySelector('.emotion-image').alt = emotion.title;
  document.querySelector('.emotion-text h2').textContent = emotion.title;
  document.querySelector('.emotion-text h2').className = emotion.class;
  document.querySelector('.emotion-text p').textContent = emotion.text;
}