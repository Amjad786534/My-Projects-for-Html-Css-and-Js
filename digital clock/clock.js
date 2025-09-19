const hours = document.querySelector("#hours");
const minute = document.querySelector("#minute");
const second = document.querySelector("#second");
let timer = () => {
    let currentDate = new Date();
    // console.log(currentDate);
    // console.log(currentDate.getMinutes());
    let createdhours=currentDate.getHours();
    hours.innerHTML = createdhours;
    minute.innerHTML = currentDate.getMinutes();
    second.innerHTML = currentDate.getSeconds();
    if(createdhours>12){
        hours.innerHTML=createdhours-12;
    }
}
setInterval(timer, 1000)
timer();