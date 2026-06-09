const input = document.querySelector('.login__input');
const button = document.querySelector('.login__button');
const form = document.querySelector('.login-form');
const music = document.getElementById('bg-music');
const validateInput = ({ target }) => {
  music.play();
  music.volume = 0.2;

  if (target.value.length > 2) {
    button.removeAttribute('disabled');
    return;
  }

  button.setAttribute('disabled', '');
}

const handleSubmit = (event) => {
  event.preventDefault();

  localStorage.setItem('player', input.value);
  
  window.location = 'game.html'; 
}

input.addEventListener('input', validateInput);
form.addEventListener('submit', handleSubmit);