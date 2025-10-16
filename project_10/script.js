const input=document.querySelector('#input');
const output=document.querySelector('#output');

input.addEventListener('input',()=>{
    let password=input.value;

    if(password.length<8){
        output.innerText="Password not 8 length";
        output.style.color="red";
    }else if(password.search(/[a-z]/)==-1){
        output.innerText="lowercase missing";
        output.style.color="red"
    }else if(password.search(/[A-Z]/)==-1){
        output.innerText="uppercase missing";
        output.style.color="red"
    }else if(password.search(/[0-9]/)==-1){
        output.innerText="number missing";
        output.style.color="red"
    }else if(password.search(/[!\@\#\$\%\^\&\*\(\)\+]/)==-1){
        output.innerText="speacial character missing";
        output.style.color="red"
    }else{
        output.innerText="Passwprd valid";
        output.style.color="green";
    }
})