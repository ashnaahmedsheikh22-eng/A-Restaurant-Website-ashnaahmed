document.getElementById("btn").onclick = function(){
    window.location = "reviews.html";
}
document.getElementById("menubtn").onclick = function () {
  document.getElementById("half").scrollIntoView({
    behavior: "smooth"
  });
};
let next = document.getElementById("next")
let items = document.getElementsByClassName("dishes")

let currentindex = 0;

function slide(index){
   Array.from(items).forEach(slide => {
  slide.classList.remove("active");
});
   items[index].classList.add("active")
   items[index].scrollIntoView({
    behavior: "smooth",
    inline: "start"
   })
}

next.onclick = function(){
  currentindex++;
  if(currentindex >= items.length){
    currentindex = 0;
    
  }
  slide(currentindex);
}


// currentindex = 0;

// function slide(index){
//     slides.forEach(slide => {
//         slide.classList.remove("active")

//     })
//     slides[index].classList.add("active")
//      slides[index].scrollIntoView({
//         behavior: "smooth",
//         inline: "start"
//     });

// }

// next.onclick = function(){
//     currentindex++;
//     if(currentindex >= slides.length){
//         currentindex = 0;
//     }
//         slide(currentindex);
// }