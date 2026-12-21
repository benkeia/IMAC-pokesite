let container = document.querySelector(".container");
let charger = document.getElementById("plus");
let offset = 0;
const limit = 300;



async function afficherPokemon() {
  const url = 'https://pokeapi.co/api/v2/pokemon/?limit=' + limit + "&offset=" + offset;

  try {
    const response = await fetch(url);
    const liste = await response.json();

    const promises = liste.results.map( element => fetch(element.url));
    const new_response = await Promise.all(promises);
    console.log(new_response);

    const pokemon_promise = new_response.map( element => element.json());
    const listes = await Promise.all(pokemon_promise);

    let html = '';
    
    for (const pokemon of listes) {

    let typesHtml = '';

    for (const t of pokemon.types) {
      typesHtml += `<p class='type type-${t.type.name}'>${t.type.name}</p>`;
    }

    html += `
      <a class='object' href='pokemondetail.html?id=${pokemon.id}'>
        <p class='object-number'>No. ${pokemon.id}</p>
        <img class='object-sprite'
            src='${pokemon.sprites.front_default}'
            alt='${pokemon.name}'
            loading='lazy'>
        <div class='object-info'>
          <p class='object-name'>${pokemon.name}</p>
          <div class='object-types'>
            ${typesHtml}
          </div>
        </div>
      </a>
    `;
      
    } 
    container.insertAdjacentHTML("beforeend", html);
    
  } catch (error) {
    console.error(error);
  }
}

charger.addEventListener("click", () => {
  offset += limit;
  console.log("click event occurred");
  afficherPokemon(200, offset);
});

afficherPokemon(200, 0);