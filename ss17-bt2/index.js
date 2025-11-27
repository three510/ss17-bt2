let btn = document.getElementById("btn");
console.log(btn);
btn.addEventListener('click', function() {
    let maintheme = document.querySelector('.mainTheme');
    maintheme.classList.toggle('lightMode');
    btn.classList.toggle('btn2');
})


