const container = document.querySelector(".container");

// Récupère la liste des Pokémon en un seul appel API
async function fetchElement(type, limit) {
  const url = "https://pokeapi.co/api/v2/" + type + "/?limit=" + limit;

  try {
    const response = await fetch(url);
    const data = await response.json();

    let html = "";
    for (const element of data.results) {
      const id = element.url.split("/").filter(Boolean).pop();
      const sprite =
        type === "pokemon"
          ? `<img class="object-sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png" alt="${element.name}" loading="lazy">`
          : "";

      html += `
        <a class="object" href="pokemondetail.html?id=${id}">
          <p class="object-number">No. ${id}</p>
          ${sprite}
          <p class="object-name">${element.name}</p>
        </a>
      `;
    }

    container.innerHTML = html;
  } catch (error) {
    console.error(error);
  }
}

fetchElement("pokemon", 1025);
