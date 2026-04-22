/* const track = document.querySelector(".carousel-track");

let position = 0;

function slide(){

position -= 1;

track.style.transform = `translateX(${position}px)`;

if(position <= -1000){
position = 0;
}

requestAnimationFrame(slide);

}

slide(); */


const btn = document.getElementById("btnTop");

window.onscroll = function() {
  if (document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

btn.onclick = function(){
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};








