// item1
var indexValue = 0;
function slideShow(){
  setTimeout(slideShow, 1500);
  var x;
  const img = document.querySelectorAll("img");
  for(x = 0; x < img.length; x++){
    img[x].style.display = "none";
  }
  indexValue++;
  if(indexValue > img.length){indexValue = 1}
  img[indexValue -1].style.display = "block";
}
slideShow();

// item9
var balls = document.getElementsByClassName("pupil");
var item9 = document.querySelector(".item-9");

document.onmousemove = function(event) {
  var itemRect = item9.getBoundingClientRect();
  
  var x = (event.clientX - itemRect.left) * 100 / itemRect.width + "%";
  var y = (event.clientY - itemRect.top) * 100 / itemRect.height + "%";

  var isInsideItem6 = (event.clientX >= itemRect.left && event.clientX <= itemRect.right) &&
                      (event.clientY >= itemRect.top && event.clientY <= itemRect.bottom);
  
  if (!isInsideItem6) {
    var centerX = 50 + "%";
    var centerY = 50 + "%";
    for (var i = 0; i < 2; i++) {
      balls[i].style.left = centerX;
      balls[i].style.top = centerY;
      balls[i].style.transform = "translate(-" + centerX + ",-" + centerY + ")";
    }  
  } else {
    for (var i = 0; i < 2; i++) {
      balls[i].style.left = x;
      balls[i].style.top = y;
      balls[i].style.transform = "translate(-" + x + ",-" + y + ")";
    }
    };
}

// item-2  
const myBox = document.getElementById("myBox");

myBox.addEventListener("click", event => {
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "OUCH! 🤕";
});

myBox.addEventListener("mouseover", event => {
    event.target.style.backgroundColor = "rgb(249, 234, 67)";
    event.target.textContent = "Don't do it 😲";
});

myBox.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "#ff4800";
    event.target.textContent = "Click Me 😀";
});

// item-7


//item-4
let div = document.getElementById("move-div");
let item4 = document.querySelector(".item.item-4");

// Detect touch device
function isTouchDevice() {
  try {
    document.createEvent("TouchEvent");
    return true;
  } catch (e) {
    return false;
  }
}

const move = (e) => {
  try {
    var x = !isTouchDevice() ? e.pageX : e.touches[0].pageX;
    var y = !isTouchDevice() ? e.pageY : e.touches[0].pageY;
  } catch (error) {}

  const rectItem4 = item4.getBoundingClientRect(); 


  if (x > rectItem4.left && x < rectItem4.right && y > rectItem4.top && y < rectItem4.bottom) {

    div.style.left = x + "px";
    div.style.top = y + "px" ;


    div.style.width = 3 + "em";
    div.style.height = 3 + "em";
  } else {

    div.style.width = 0;
    div.style.height = 0;
  }
};

// For mouse
document.addEventListener("mousemove", (e) => {
  move(e);
});

// For touch
document.addEventListener("touchmove", (e) => {
  move(e);
});
