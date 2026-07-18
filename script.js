window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
const burgerBtn = document.querySelector('#burger-btn');
const navMenu = document.querySelector('nav ul');

burgerBtn.addEventListener('click', function() {
    navMenu.classList.toggle('active');
});