 
document.getElementById("click").addEventListener("click", function () {
    let color=["red","blue", "green", "black"];
    let random= Math.floor(Math.random()*color.length);
    document.body.style.backgroundColor= color[random];
});
