function filterCards(feeling) {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const title = card.querySelector('h3').textContent;
    if (feeling === 'all' || title.includes(feeling)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}