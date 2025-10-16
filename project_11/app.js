const container=document.querySelectorAll('span');
console.log(container);
container.forEach((vsk) => {
    vsk.addEventListener("click",()=>{
        vsk.classList.toggle("active")
    })
});