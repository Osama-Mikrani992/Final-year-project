const totalGlasses = 8;
const glassesContainer = document.getElementById("glasses");
const fill = document.getElementById("fill");
const remaining = document.getElementById("remaining");
const percentage = document.getElementById("percentage");

let current = 0;

// Create glasses dynamically
for(let i=0;i<totalGlasses;i++){
    const glass = document.createElement("div");
    glass.classList.add("glass");
    glass.innerText = "250ml";
    glass.addEventListener("click", ()=>updateGlasses(i));
    glassesContainer.appendChild(glass);
}

function updateGlasses(index){
    if(index === current-1){
        current--;
    } else {
        current = index+1;
    }

    const allGlasses = document.querySelectorAll(".glass");

    allGlasses.forEach((glass,i)=>{
        if(i < current){
            glass.classList.add("active");
        } else {
            glass.classList.remove("active");
        }
    });

    updateMainCup();
}

function updateMainCup(){
    const percent = (current / totalGlasses) * 100;
    fill.style.height = percent + "%";

    if(percent === 0){
        percentage.innerText = "";
    } else {
        percentage.innerText = percent + "%";
    }

    const remainingLiters = 2 - (current * 0.25);

    if(remainingLiters <= 0){
        remaining.innerText = "Goal Completed 🎉";
    } else {
        remaining.innerText = remainingLiters.toFixed(2) + "L Remaining";
    }
}
