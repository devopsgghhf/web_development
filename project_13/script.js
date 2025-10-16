const input=document.querySelector('#input');
const copy=document.querySelector('#copy');
const lengthp=document.querySelector('#length');
const upper=document.querySelector('#uppercase');
const lower=document.querySelector('#lowercase');
const num=document.querySelector('#number');
const syb=document.querySelector('#char');
const btn=document.querySelector('#generate');

const upperstr="QWERTYUIOPASDFGHJKLZXCVBNM";
const lowerstr="qwertyuiopasdfghjklzxcvbnm";
const numstr="1234567890";
const symbolstr="!@#$%^&*()_+{}|:?><";

let password='';

btn.addEventListener('click',()=>{
    let str='';
    let password='';
    if(upper.checked){
        str+=upperstr;
    }
    if(lower.checked){
        str+=lowerstr;
    }
    if(num.checked){
        str+=numstr;
    }
    if(syb.checked){
        str+=symbolstr;
    }
    console.log(str,"String");
    for(let i=0;i<lengthp.value;i++){
        let index=Math.floor(Math.random()*str.length);
        password+=str[index];
    }
    console.log(password,"Password");
    input.value=password;
});

copy.addEventListener('click',()=>{
   if(input===''){
    alert("Generate password");
   }else{
     let newele=document.createElement('textarea');
    newele.value=input.value;
    document.body.appendChild(newele);
    newele.select();
    document.execCommand('copy');
    alert('copy');
    newele.remove();
    setTimeout(()=>{
        input.value='';
    },1000);
   }
})

