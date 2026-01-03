const buttonNo = document.getElementById('no');
const buttonYes = document.getElementById('yes');
const box = document.getElementById('box');
const gif = document.getElementById('gif');

let height;
let width;

function updateScreenSize() {
    height = window.innerHeight - buttonNo.offsetHeight;
    width = window.innerWidth - buttonNo.offsetWidth;
}

window.addEventListener('resize', updateScreenSize);
updateScreenSize();

buttonNo.addEventListener('mouseover', () => {
    buttonNo.style.position = "absolute";
    buttonNo.style.top = Math.random() * height + "px";
    buttonNo.style.left = Math.random() * width + "px";
});

buttonYes.addEventListener('click', () => {
    box.style.display = "none";
    gif.style.display = "block";
});
