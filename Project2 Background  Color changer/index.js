// const button1=document.getElementById("first");
// button1.addEventListener('click',()=>
//     {
//     button1.style.color="orange"; 
// });


// const button2=document.getElementById("second");
// button2.addEventListener('click',()=>
//     {
//     button2.style.color="red"; 
// });


// const button3=document.getElementById("third");
// button3.addEventListener('click',()=>
//     {
//     button3.style.color="green"; 
// });


// Or Short method
const parent = document.getElementById('parent');

parent.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        document.body.style.backgroundColor = e.target.innerText;
    }
});
