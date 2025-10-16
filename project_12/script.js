const quiz=[
    {
        questions:"What is HTML full form",
        opt_a:"Hyper text markup lanhuage",
        opt_b:"c++",
        opt_c:"c",
        opt_d:"GO",
        rightanswer:"Hyper text markup lanhuage"
    },
    {
         questions:"which develoment is best",
        opt_a:"Web development",
        opt_b:"app development",
        opt_c:"software development",
        opt_d:"AI/ML development",
        rightanswer:"web development"
    },
     {
         questions:"cs full form",
        opt_a:"computer sciences",
        opt_b:"ba",
        opt_c:"bcom",
        opt_d:"ma",
        rightanswer:"computer sciences"
    }
]

const question=document.querySelector("#question");
const text1=document.querySelector('#text_option_a');
const text2=document.querySelector('#text_option_b');
const text3=document.querySelector('#text_option_c');
const text4=document.querySelector('#text_option_d');
const btn=document.querySelector('.submit');

let score=0;
let current=0;

question.textContent=quiz[current].questions;
text1.textContent=quiz[current].opt_a;
text2.textContent=quiz[current].opt_b;
text3.textContent=quiz[current].opt_c;
text4.textContent=quiz[current].opt_d;

btn.addEventListener('click',()=>{
    let check=document.querySelector('input[type="radio"]:checked')
    console.log(check);

    if(check===null){
        alert("select a option")
    }
    else{
        if(check.nextElementSibling.textContent===quiz[current].rightanswer){
            score++;
        }
    }
    current++;

    if(current<quiz.length){
        question.textContent=quiz[current].questions;
text1.textContent=quiz[current].opt_a;
text2.textContent=quiz[current].opt_b;
text3.textContent=quiz[current].opt_c;
text4.textContent=quiz[current].opt_d;
check=false;
    }
    else{
        alert(`you score ${score} out of ${quiz.length}`);
        location.reload();
    }
})

