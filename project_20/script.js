const month=document.querySelector('.month');
const day=document.querySelector('.day');
const dt=document.querySelector('.date');
const year=document.querySelector('.year');

window.addEventListener('DOMContentLoaded',()=>{
    let date=new Date();
    month.textContent=date.toLocaleDateString("en-us",{month:"long"});;
    day.textContent=date.toLocaleDateString("en-us",{weekday:"long"});
    dt.textContent=date.getDate();
    year.textContent=date.getFullYear();
})
