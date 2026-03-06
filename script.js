const buttons = document.querySelectorAll(".nav-btn");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        alert(btn.innerText + " button clicked");

    });

});