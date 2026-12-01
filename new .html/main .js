
let btn = document.getElementById("btn");
let body = document.body;

btn.addEventListener("click", function () {

    if (body.classList.contains("light")) {
        body.classList.replace("light", "dark");
        btn.textContent = "Switch to Light";
    }

    else {
        body.classList.replace("dark", "light");
        btn.textContent = "Switch to Dark";
    }

});

function  friends(){
    alert("Hello Welcome dear ")
}
friends()