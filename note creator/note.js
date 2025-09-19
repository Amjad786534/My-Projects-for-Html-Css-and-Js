const butn=document.querySelector("button");
const notecontainer=document.querySelector(".notes-container");
const input=document.querySelector(".inplikefield")
const container=document.querySelector(".container")
butn.addEventListener("click",function(){
    let para=document.createElement("p");
     let img =document.createElement("img");
    para.setAttribute("contenteditable","true");
    para.className="inplikefield";
    notecontainer.appendChild(para).appendChild(img);
    img.src="./images/delete.png";
    store()
})
notecontainer.addEventListener("click",function(e){
    if(e.target.tagName==="IMG"){
        e.target.parentElement.remove();
        store()
    }
})
function store(){
    localStorage.setItem("data",notecontainer.innerHTML)
}
function show(){
    notecontainer.innerHTML=localStorage.getItem("data");
}
show()