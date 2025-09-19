const date=document.querySelector("#date");
const day=document.querySelector("#day");
const month=document.querySelector("#month");
const year=document.querySelector("#year");
const hours=document.querySelector("#hours");
const minutes=document.querySelector("#minutes");
const seconds=document.querySelector("#seconds");
let calender=function(){
    const mnth=["Jaunary","Febuary","March","April","May","June","July","August","September","October","November","December"];
    const dy=["Monday","Tuesday","Wednesday","Thirsday","Friday","Saturday","Sunday"];
    let newDate=new Date();
    date.innerHTML=newDate.getDate();
    day.innerHTML=dy[newDate.getDay()-1];
    month.innerHTML=mnth[newDate.getMonth()];
    year.innerHTML=newDate.getFullYear();
}
calender();
let timerfun=()=>{
    let fetchedDate=new Date();
    let hrs=fetchedDate.getHours()
    hours.innerHTML=hrs;
    minutes.innerHTML=fetchedDate.getMinutes();
    seconds.innerHTML=fetchedDate.getSeconds();
    if(hrs>12){
        hours.innerHTML=hrs-12;
    }
}
setInterval(timerfun,1000);