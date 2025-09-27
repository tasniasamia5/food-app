async function food(country) {
    let response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
    );

    let obj = await response.json();
    let foods = obj.meals;

    container.innerHTML = "";

    if(!foods) return;

    for (let foodItem of foods){
        let div = document.createElement("div");
        let h2 = document.createElement("h2");
        let img = document.createElement("img");

        div.className = "card bg-[#567c8d] shadow-sm";
        img.className = "w-full h-40 object-cover rounded-lg shadow-md transition-transform duration-300 hover:scale-105";
        h2.className = "title";

        if (foodItem.strMealThumb){
            img.src = foodItem.strMealThumb;
        }
        if (foodItem.strMeal){
            h2.textContent = foodItem.strMeal;
        }

        div.appendChild(img);
        div.appendChild(h2);
        container.appendChild(div);
    }
}

let country = "";
let container = document.querySelector("#card-container");
let form = document.querySelector("#search-form");
let input = document.querySelector("#Search-input");
let button = document.querySelector("#Search-button");

button.addEventListener("click", (e) => {
    e.preventDefault();
    country = input.value.trim();
    if (country){
        food(country);
    }
});