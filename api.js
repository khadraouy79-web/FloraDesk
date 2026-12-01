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
 