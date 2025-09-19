const genBtn = document.querySelector("#genbtn");
const cpyBtn = document.querySelector("#cpyimg");
const inpfild = document.querySelector("#password");
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowrcase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbl = "#@$%^&*!<>?:'|/()";
const allchar = upperCase + lowrcase + number + symbl;

genBtn.addEventListener("click", function () {
  let length = 12;
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)]
  password += lowrcase[Math.floor(Math.random() * lowrcase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbl[Math.floor(Math.random() * symbl.length)];
  while (length > password.length) {
    password += allchar[Math.floor(Math.random() * allchar.length)];
    inpfild.value = password;
  }
})
cpyBtn.addEventListener("click", function () {
  // inpfild.select();
  // document.execCommand("copy");
  navigator.clipboard.writeText(inpfild.value);
})

