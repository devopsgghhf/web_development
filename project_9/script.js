const input=document.querySelector('#ipt');
const sbt=document.querySelector('#submit');
const image=document.querySelector('.image');

sbt.addEventListener('click',()=>{
    const btnvalue=input.value;

    if(!btnvalue){
        alert('Enter URL');
        return;
    }else{
        image.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input}`;
        image.alt=`QR code is:- ${input}`;
    }
})
























// const input=document.querySelector('#ipt');
// const btn=document.querySelector('#submit');
// const image=document.querySelector('.image');

// console.log(input,btn,image);

// btn.addEventListener('click',()=>{
//     const btnvalue=input.value;

//     if(!btnvalue){
//         alert("Please Enter URL: ");
//         return
//     }else{
//         image.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input}`;
//         image.alt=`QR code:- ${input}`;
//     }
// })