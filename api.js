export async function fetchFloraDesk() {
  try {
    const response = await fetch(
      "/Data/plantes.json"
    );

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    console.log(data)
    return data;

  } catch (error) {
    const container = document.getElementById("cardsContainer");

    container.textContent =
      "Impossible de charger les plants. Veuillez réessayer.";

    container.classList.add("text-red-500", "text-center");

    console.error(error);
    return null;
  }
 
}
fetchFloraDesk()
 



export async function fetchWhiter(safi) {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${safi}&count=1&language=fr&countryCode=MA`
    );

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    console.log(data)
    return data;

  } catch (error) {
    const container = document.getElementById("meteo");

    container.textContent =
      "Impossible de charger les meteo. Veuillez réessayer.";

    container.classList.add("text-red-500", "text-center");

    console.error(Error,"une problem de type");
    return null;
  }
 
}
fetchWhiter()