const numNumb = document.getElementById("btn");
const lable = document.getElementById("lable");

let max = 10;
let min = 5;
let randomNum;

numNumb.onclick = () => {
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    lable.textContent = randomNum;
}
