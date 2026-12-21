const container = document.querySelector(".container");
const SPRITES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";
const limit = 1025;

async function afficherPokemon() {
  const url = "https://pokeapi.co/api/v2/pokemon/?limit=" + limit;

  try {
    const response = await fetch(url);
    const liste = await response.json();

    // affichage des fiches
    let html = "";
    for (const element of liste.results) {
      const id = element.url.split("/").filter(Boolean).pop();

      html += `
        <a class="object" href="pokemondetail.html?id=${id}">
          <p class="object-number">No. ${id}</p>
          <img class="object-sprite"
               src="${SPRITES}${id}.png"
               alt="${element.name}"
               width="96" height="96"
               loading="lazy">
          <div class="object-info">
            <p class="object-name">${element.name}</p>
            <div class="object-types" id="types-${id}"></div>
          </div>
        </a>
      `;
    }
    container.insertAdjacentHTML("beforeend", html);

    // les types prennent plus de temps pour s'afficher -> requête asynchrone à part
    const reponses = await Promise.all(liste.results.map(el => fetch(el.url)));
    const pokemons = await Promise.all(reponses.map(r => r.json()));

    for (const pokemon of pokemons) {
      let typesHtml = "";
      for (const t of pokemon.types) {
        typesHtml += `<p class="type type-${t.type.name}">${t.type.name}</p>`;
      }
      document.getElementById("types-" + pokemon.id).innerHTML = typesHtml;
    }

  } catch (error) {
    console.error(error);
  }
}

afficherPokemon();
