import { fetchFloraDesk } from "./api.js";
import { modifyPlants, plantEditor } from "./modify.js";

fetchFloraDesk()

  .then(data => {
     if (data === null) return;
  const container = document.querySelector("#cardsContainer");
  const searshBar = document.getElementById("searshBar");
  const selectCategorie = document.getElementById("categories");
  const sourt = document.getElementById("sourt")
  const plants = data.plants

   function displayPlants(plants) {
    container.innerHTML="";


    plants.forEach(plant => {


    const card = document.createElement("article");
    card.className = "card movie-card bg-green-300 text-white rounded-xl overflow-hidden hover:bg-green-600 transition-transform duration-300 hover:scale-105 cursor-pointer m-4 border-2 border-solid";

    const info = document.createElement("article")
    info.className = "flex items-center justify-between gap-2 p-2";

    const modDelet = document.createElement("article")
    info.className = "flex items-center justify-between gap-2 p-2";

    const deletetAll = document.createElement("article")
    info.className = "flex items-center justify-between gap-2 p-2";


    const image = document.createElement("img");    
    image.src = plant.image;
    image.alt = plant.name;
    image.className = "w-full h-80 object-cover";

    const titel = document.createElement("div");
    titel.textContent = plant.name
    titel.className = "text-green-900 font-bold m-2"

    const sName = document.createElement("div");
    sName.textContent = plant.scientificName
    sName.className = "text-green-900 italic m-2"

    const category = document.createElement("div");
    category.textContent = plant.category
    category.className = "text-green-900 italic m-2"

    const exposition = document.createElement("div");
    exposition.textContent = plant.exposition
    exposition.className = "text-green-900 italic m-2"

    const watering = document.createElement("div");
    watering.textContent = plant.watering
    watering.className = "text-green-900 italic m-2"

    const quantity = document.createElement("div");
    quantity.textContent = plant.quantity
    quantity.className = "text-green-900 italic m-2"

    const price = document.createElement("div");
    price.textContent = plant.price
    price.className = "text-green-900 italic m-2"

    const modifay = document.createElement("button");
    modifay.textContent = "Modifier"
    modifay.className = "text-green-900 italic m-2 border-2 rounded-xl"

    const deletet = document.createElement("button");
    deletet.textContent = "Deletet"
    deletet.className = "text-red-600 italic m-2 border-2 rounded-xl inline-flex"

    const deleteIcon = document.createElement("img");
    deleteIcon.src = "img/delete.png"
    deleteIcon.alt = ""
    deleteIcon.className = "w-6 h-6"



    

     modifay.addEventListener("click", () => modifyPlants(plant));





    card.append(image, titel, sName, category, exposition, watering, info, modDelet);
    info.append(quantity, price)
    modDelet.append(modifay, deletetAll)
    deletet.append(deleteIcon);
    deletetAll.append(deletet);

    container.append(card);

    }


    )}
    displayPlants(data.plants);




   
    //totales





  const total = document.getElementById("refrenceNum");
  const uniTotal = document.getElementById("unitesNum");
  const valeurTotal = document.getElementById("valeurNum");

  function totalUpdates () {
     const totalStock = plants.reduce((total, plant) => {
        return total + Number(plant.quantity);  
    
  } ,0); 

    const totalMony = plants.reduce((total, plant) => {
        return total + Number(plant.price) * Number(plant.quantity);
    },0);




    total.textContent = plants.length;
    uniTotal.textContent =  totalStock;
    valeurTotal.textContent = totalMony.toFixed(2);

   };
    
    totalUpdates ();
    
    


    //searsh

    searshBar.addEventListener("input" , () => {
        
    const search = searshBar.value.trim().toLowerCase();

    const results = data.plants.filter(plant => {
      return plant.name.toLowerCase().includes(search);
    });
    console.log("test")

    displayPlants(results);
      });

    //select



    selectCategorie.addEventListener("change" , () => {
        const categorie = selectCategorie.value;

        const results = plants.filter(plant => {
            return  categorie === "" || plant.category === categorie ;
            
        });
        displayPlants(results);
    })




    
     sourt.addEventListener("change" , () => {
        const value = sourt.value;      
        const results = [...plants];
            if( value === "az"){
            return  results.sort((a, b) => localeCompare(b.name, "fr"));
            }

            if ( value === "za"){
                results.sort((a, b) => b.name.localeCompare(a.name, "fr"));
            }

            if (value === "prixCroissant"){
                 results.sort((a, b) => a.price - b.price);
            }

            if (value === "prixDecroissant"){
                results.sort((a, b) => b.price - a.price);
            }

            displayPlants(results);

            
            
        });
        



    function refreshCards() {
      const query = searshBar.value.trim().toLowerCase();
      const results = plants.filter(plant =>
        (!selectCategorie.value || plant.category === selectCategorie.value) &&
        [plant.name, plant.scientificName].some(name => name.toLowerCase().includes(query))
      );

      displayPlants(results); 
    
    }

    searshBar.addEventListener("input", refreshCards);
    selectCategorie.addEventListener("change", refreshCards);
    sourt.addEventListener("change", refreshCards);
    plantEditor(() => {
      refreshCards();
      totalUpdates();
    });
    refreshCards();
    
    




  });









    