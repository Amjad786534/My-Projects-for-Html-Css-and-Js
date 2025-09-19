const dobDays = document.querySelector(".dynum");
const btn = document.querySelector("#img");
const inp1 = document.querySelector("#dys");
const inp2 = document.querySelector("#mnth");
const inp3 = document.querySelector("#yer");
const dobyear=document.querySelector(".yernum");
const dobmonth=document.querySelector(".mnthnum")
btn.addEventListener("click", function () {
    //for past
    // let birthDate=new Date();
    // let birthDays=birthDate.getDay();
    // let birthMnth=birthDate.getMonth();
    // let birthyer=birthDate.getFullYear()
    //for present
    let presentDate=new Date();
    let prsntDys=presentDate.getDate();
    let prsntmnth=presentDate.getMonth();
    let presentyer=presentDate.getFullYear();
    let finalDays,finalMonths,finalYears;
    finalYears=presentyer-inp3.value;
    dobyear.innerHTML=finalYears;
    if(prsntmnth>=inp2.value){
        finalMonths=prsntmnth-inp2.value
        dobmonth.innerHTML=finalMonths
    }
    else{
        finalYears--;
        finalMonths=12+prsntmnth-inp2.value
        dobmonth.innerHTML=finalMonths;
    }
    if(prsntDys>=inp1.value){
        finalDays=prsntDys-inp1.value;
        dobDays.innerHTML=finalDays;
    }
    else{
    finalMonths--;
    finalDays=getMnthintoDays(inp3.value,inp2.value)+1+prsntDys-inp1.value;
    dobDays.innerHTML=finalDays;
    }
    function getMnthintoDays(year,month){
        return new Date(year,month,0).getDate()
    }
    //   if (finalMonths < 0) {
    //     finalMonths = 11;
    //     finalYears--;
    // }
})


