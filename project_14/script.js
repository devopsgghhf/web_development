const input=document.querySelector('#int');
const output=document.querySelector('#show');

input.addEventListener('input',()=>{
    let value=input.value;
    let ot=value*2.2;
    output.textContent=ot.toFixed(2);
});