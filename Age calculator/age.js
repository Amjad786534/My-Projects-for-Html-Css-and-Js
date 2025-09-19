const inputbox = document.querySelector("#date");
inputbox.max = new Date().toISOString().split("T")[0];
const button = document.querySelector("#btn");
const reprsenterFeild = document.querySelector("#result");
button.addEventListener("click", function () {
    //for past
    let birthDate = new Date(inputbox.value);
    let brthdatPst = birthDate.getDate();
    let brthmnthPst = birthDate.getMonth();
    let brthyerPst = birthDate.getFullYear();
    //for current
    let todayDate = new Date();
    let brthdatPrsnt = todayDate.getDate();
    let brthmnthPrsnt = todayDate.getMonth();
    let brthyerPrsnt = todayDate.getFullYear();
    let finalYear, finalMonth, finalDate;
    finalYear = brthyerPrsnt - brthyerPst;

    if (brthmnthPrsnt >= brthmnthPst) {
        finalMonth = brthmnthPrsnt - brthmnthPst;
    }
    else {
        finalYear--;
        finalMonth = 12 + brthmnthPrsnt - brthmnthPst;
    }
    if (brthdatPrsnt >= brthdatPst) {
        finalDate = brthdatPrsnt - brthdatPst;
    }
    else {
        finalMonth--;
        // this fuc give days in months
        finalDate = getYRandMNT(brthyerPst, brthmnthPst+1) + brthdatPrsnt - brthdatPst;
    }
    function getYRandMNT(year, month) {
        return new Date(year, month, 0).getDate();
    }
    if (finalMonth < 0) {
        finalMonth = 11;
        finalYear--;
    }
    reprsenterFeild.innerHTML = `you are ${finalYear} years,${finalMonth} months and ${finalDate} days old`

    // console.log(finalYear,finalMonth,finalDate)
})

