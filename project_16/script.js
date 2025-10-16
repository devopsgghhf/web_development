const input=document.querySelector('#para');
const button=document.querySelector('#btn');
const output=document.querySelector('span');

button.addEventListener('click',()=>{
   let val=input.value;
   let count=0;

  for(let i=0;i<val.length;i++){
   if(val[i]==='a'||val[i]==='e'||val[i]==='i'||val[i]==='o'||val[i]==='u'){
        count++;
   }  
   output.textContent=count;
  }

}
)