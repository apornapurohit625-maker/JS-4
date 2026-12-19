let input = document.getElementById("myText");
let qrImg = document.getElementById("qrImg");
let genBtn = document.getElementById("genBtn");
let modeBtn = document.getElementById("modeBtn");

genBtn.addEventListener("click", function(){
  let text = input.value;
  if(text === ""){
    text = "Hello";
  }
  qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + text;
  input.value = "";
});

modeBtn.addEventListener("click", function(){
  document.body.classList.toggle("dark");
  if(document.body.classList.contains("dark")){
    modeBtn.innerText = "☀️";
  } else {
    modeBtn.innerText = "🌙";
  }
});