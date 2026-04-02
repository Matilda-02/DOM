let title= document.getElementById("main-title")
let description=document.getElementById("description")
let textBtn=document.getElementById("change-text-btn")
let colorBtn=document.getElementById("change-color-btn")

textBtn.addEventListener("click",function(){
    description.textContent="This is a new description from my javascript code"
})
colorBtn.addEventListener("click",function(){
    title.style.color="red"
})
