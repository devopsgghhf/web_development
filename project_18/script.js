const scrollbar=document.querySelector('.scrollbar');

window.addEventListener('scroll',()=>{
    console.log('ScrollY',window.scrollY);
    console.log('innerheight',window.innerHeight);
    console.log('scrollheight',document.body.scrollHeight);
    let percentage=(window.scrollY/ (document.body.scrollHeight-window.innerHeight))*100;
    scrollbar.style.width=percentage+"%";
})