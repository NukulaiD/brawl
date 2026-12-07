var myImage = document.querySelector("img");

myImage.onclick = function () {
  var mySrc = myImage.getAttribute("src");
  if (mySrc === "./brawl.jfif") {
    myImage.setAttribute("src", "./images.jfif");
  } else {
    myImage.setAttribute("src", "./brawl.jfif");
  }
};