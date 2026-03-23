let spaceShip = document.querySelector(".spaceship");
let shotSound = document.querySelector('.shoot');

let followMouse = true;
let mouseX = 0;
let mouseY = 0;

// let bulletFollowMouse = true
document.addEventListener("click", function (e) {
  followMouse = true;
  document.body.style.cursor = "none";
  let bulletPositionY = 0;
  bulletPositionY = e.clientY;
  bulletPositionX = e.clientX;
  let bullet = document.createElement("img");
  bullet.classList.add("bullet");
  bullet.src = "images/Gemini_Generated_Image_7klf8c7klf8c7klf.png";
  document.body.appendChild(bullet);
  shotSound.currentTime = 0;
  shotSound.play();
  bullet.style.left = bulletPositionX + "px";
  bullet.style.top = bulletPositionY + "px";
  let id;
  id = requestAnimationFrame(animate);
  function animate() {
    bulletPositionY -= 15;
    bullet.style.top = bulletPositionY + "px";
    console.log(bullet.offsetTop)
    if (bullet.offsetTop > 0) {
      id = requestAnimationFrame(animate);
    } else {
      bullet.remove();
    }
  }
  // cancelAnimationFrame(id);
});
document.addEventListener("mousemove", function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (followMouse) {
    // document.addEventListener('click')
    spaceShip.style.left = mouseX + "px";
    spaceShip.style.top = mouseY + "px";
  }
});
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
  unfollowMouse(e);
});
document.addEventListener("keydown", function (e) {
  if (e.code === "ControlLeft" || e.code === "ControlRight") {
    unfollowMouse(e);
  }
});
function unfollowMouse() {
  followMouse = false;
  document.body.style.cursor = "auto";
}
