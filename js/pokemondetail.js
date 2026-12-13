const carte = document.getElementById("carte");
const numero = document.getElementById("numero");
const image = document.getElementById("image");
const nom = document.getElementById("nom");
const types = document.getElementById("types");
const description = document.getElementById("description");

function afficherPokemon(pokemon, desc) {
  nom.textContent = pokemon.name;
  numero.textContent = "#" + pokemon.id;
  image.src = pokemon.sprites.other["official-artwork"].front_default;
  image.alt = pokemon.name;

  types.innerHTML = "";
  pokemon.types.forEach(function (typePokemon) {
    const badge = document.createElement("span");
    badge.classList.add("type", "type-" + typePokemon.type.name);
    badge.textContent = typePokemon.type.name;
    types.appendChild(badge);
  });

  carte.dataset.type = pokemon.types[0].type.name;

  const entreeDescription = desc.flavor_text_entries.find(function (entree) {
    return entree.language.name === "en";
  });

  description.textContent = entreeDescription
    ? entreeDescription.flavor_text.replace(/[\n\f\r]/g, " ")
    : "Description indisponible.";
}

async function chargerPokemon(nomPokemon) {
  try {
    const reponsePokemon = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + nomPokemon
    );
    if (!reponsePokemon.ok) {
      throw new Error("Erreur PokéAPI Pokémon");
    }

    const pokemon = await reponsePokemon.json();
    const reponseDesc = await fetch(pokemon.species.url);
    if (!reponseDesc.ok) {
      throw new Error("Erreur PokéAPI description");
    }

    const desc = await reponseDesc.json();
    afficherPokemon(pokemon, desc);
  }
  catch (error) {
    description.textContent = "Impossible de charger les données du Pokémon.";
    console.error("Impossible de charger le Pokémon");
  }
}

chargerPokemon("715");
