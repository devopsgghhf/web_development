const input1=document.querySelector('#input1');
const input2=document.querySelector('#input2');
const input3=document.querySelector('#input3');

input1.addEventListener('input',()=>{
    let c=input1.value;
    let f=(c*9/5)+32;
    let k=c+273.15;
    input2.value=f.toFixed(3);
    input3.value=k.toFixed(3);
})

input2.addEventListener('input',()=>{
    let f=input2.value;
    let c=(f-32)*5/9;
    let k=(f-32)*5/9+273.15;
    input1.value=c.toFixed(3);
    input3.value=k.toFixed(3);
});

input3.addEventListener('input',()=>{
    let k=input3.value;
    let c=k-273.15;
    let f=(k-273.15)*9/5+32;
    input1.value=c.toFixed(3);
    input2.value=f.toFixed(3);
})