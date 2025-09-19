const container = document.querySelector(".container");
function forVisible() {
    let boxDiv = document.createElement("div");
    boxDiv.setAttribute("class", "box");
    container.appendChild(boxDiv);
    let hedPara = document.createElement("p");
    hedPara.className = "hedpara";
    boxDiv.appendChild(hedPara);
    let texspan = document.createElement("span");
    texspan.id = "spn";
    texspan.textContent = "write text here";
    hedPara.appendChild(texspan);
    let editablePara = document.createElement("p");
    editablePara.setAttribute("contenteditable", "true")
    editablePara.setAttribute("id", "para");
    boxDiv.appendChild(editablePara);
    let ordrlist = document.createElement("ul");
    boxDiv.appendChild(ordrlist);
    let list = document.createElement("li");
    ordrlist.appendChild(list);
    let span1 = document.createElement("span");
    span1.id = "spn1";
    span1.innerHTML = "0";
    list.appendChild(span1)
    let crossspn = document.createElement("span");
    crossspn.setAttribute("id", "cross");
    crossspn.innerText = "X";
    list.appendChild(crossspn);
    let button = document.createElement("button");
    button.id = "btn";
    button.innerText = "click here";
    boxDiv.appendChild(button);
    button.addEventListener("click", () => {
        span1.innerHTML = editablePara.innerHTML;
        dataSaver()
    })
    button.addEventListener("dblclick", function () {
        boxDiv.classList.add("hidden");
        alert("You have pressed double click")
    })
    crossspn.addEventListener("click", () => {
        list.remove("spn1");
        dataSaver()
    })
    function dataSaver() {
        localStorage.setItem("data", span1.innerHTML)
    }
    function showData(){
        span1.innerHTML=localStorage.getItem("data");
    }
    showData();

}
forVisible()
//this was all about dom.



