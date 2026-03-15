const button = document.getElementById('button');

button.addEventListener('click', function() {
    window.location.href = 'https://github.com/dima20120111';
});

const container = document.getElementById('container');
const aboutMe = document.getElementById('about-me');
const btn = document.getElementById('btn');  
const backBtn = document.getElementById('back');

backBtn.addEventListener('click', function() {
    aboutMe.style.opacity = '0';
    setTimeout(() => {
        aboutMe.style.visibility = 'hidden';
        container.style.visibility = 'visible';
        container.style.opacity = '1';
    }, 500);
});

btn.addEventListener('click', function() {
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.visibility = 'hidden';
        aboutMe.style.visibility = 'visible';
        aboutMe.style.opacity = '1';
    }, 500);
});