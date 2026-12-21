const container = document.querySelector(".container");

async function afficherPokemon() {
  const url = "https://pokeapi.co/api/v2/pokemon/?limit=1025";

  try {
    const response = await fetch(url);
    const liste = await response.json();

    // toutes les fiches, en parallèle
    const reponses = await Promise.all(liste.results.map(el => fetch(el.url)));
    const pokemons = await Promise.all(reponses.map(r => r.json()));

    // toutes les cartes, d'un coup
    let html = "";
    for (const pokemon of pokemons) {

      let typesHtml = "";
      for (const t of pokemon.types) {
        typesHtml += `<p class="type type-${t.type.name}">${t.type.name}</p>`;
      }

      html += `
        <a class="object" href="pokemondetail.html?id=${pokemon.id}">
          <p class="object-number">No. ${pokemon.id}</p>
          <img class="object-sprite"
               src="${pokemon.sprites.front_default}"
               alt="${pokemon.name}"
               width="96" height="96"
               loading="lazy">
          <div class="object-info">
            <p class="object-name">${pokemon.name}</p>
            <div class="object-types">${typesHtml}</div>
          </div>
        </a>
      `;
    }
    container.innerHTML = html;

  } catch (error) {
    console.error(error);
  }
}

afficherPokemon();
