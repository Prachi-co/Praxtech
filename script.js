const blob = document.querySelector(".blob");

document.addEventListener("mousemove", (e)=>{

const x = (e.clientX/window.innerWidth-0.5)*40;

const y = (e.clientY/window.innerHeight-0.5)*40;

blob.style.transform =
`translate(${x}px,${y}px)`;

});