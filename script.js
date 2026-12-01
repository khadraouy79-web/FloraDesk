import { fetchFloraDesk } from "./api.js";

fetchFloraDesk()

  .then(data => {
     if (data === null) return;
  const container = document.querySelector("#cardsContainer");

   function displayPlants(plants) {
    container.innerHTML="";

    plants.forEach(plant => {

    const card = document.createElement("article");
    card.className = "card movie-card bg-black/70 text-white rounded-xl overflow-hidden hover:bg-gray-700 transition-transform duration-300 hover:scale-105 cursor-pointer";

    const image = document.createElement("img");    
    image.src = plant.image;
    image.alt = plant.name;
    image.className = "w-full h-80 object-cover";

    const titel = document.createElement("div");
    titel.textContent = plant.name
    titel.className = "font-bold"


    card.append(image, titel);

    container.append(card);

    }


    )}
    displayPlants(data.plants);


    });