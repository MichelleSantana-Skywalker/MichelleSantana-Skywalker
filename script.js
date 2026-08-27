document.querySelectorAll('.meal-card').forEach((card) => card.addEventListener('click', () => {
  if (!card.classList.contains('done')) {
    document.querySelectorAll('.meal-card.current').forEach((meal) => meal.classList.remove('current'));
    card.classList.add('current');
  }
}));
document.querySelector('.upload').addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = 'application/pdf'; input.click();
});
