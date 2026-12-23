let btn = document.getElementById("btn")

btn.addEventListener("dblclick", () => {
    document.querySelector(".box").style.background = "red";
});


// btn.addEventListener("click",()=>{
//     alert("hyy you sure , change the content.")
//     document.querySelector(".box").innerHTML="Hyy ,i am the anotherbox."
// })

btn.addEventListener("dblclick", ()=>{
    document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click!"
})

btn.addEventListener("contextmenu", ()=>{
    alert("Dont hack us by Right click Please")
})

document.addEventListener("keydown", (e)=>{
    console.log(e, e.key, e.keyCode)
})