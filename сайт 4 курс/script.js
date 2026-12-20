
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');

menuToggle?.addEventListener('click', () => {
    nav?.classList.toggle('show');
});


const registerForm = document.getElementById('registerForm');

registerForm?.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Пароли не совпадают!');
        return;
    }

    alert('Спасибо за регистрацию, ' + name + '!');

    window.location.href = 'login.html';

});


const loginForm = document.getElementById('loginForm');

loginForm?.addEventListener('submit', function(event) {

    event.preventDefault();

    alert(
        'Форма входа пока демонстрационная. ' +
        'Для настоящей авторизации необходимо подключить систему аккаунтов.'
    );

});
