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

  const nomFrancais = desc.names.find(function (entree) {
    return entree.language.name === "fr";
  });

  nom.textContent = nomFrancais ? nomFrancais.name : pokemon.name;

  //eventuellement pouvoir permettre d'afficher les types en français
  pokemon.types.forEach(function (typePokemon) {
    const badge = document.createElement("span");
    badge.classList.add("type", "type-" + typePokemon.type.name);
    badge.textContent = typePokemon.type.name;
    types.appendChild(badge);
  });

  carte.dataset.type = pokemon.types[0].type.name;

  const entreeDescription = desc.flavor_text_entries.find(function (entree) {
    return entree.language.name === "fr";
  });

  description.textContent = entreeDescription
    ? entreeDescription.flavor_text.replace(/[\n\f\r]/g, " ")
    : "Description indisponible.";

  const statistiques = pokemon.stats.map(function (stat) {
    return {
      label: stat.stat.name,
      value: stat.base_stat,
    };
  });

  const svg = document.getElementById("pokemon-radar");
  createRadarChart(svg, statistiques, "#ee8130");
}

async function chargerPokemon(nomPokemon) {
  try {
    const reponsePokemon = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + nomPokemon
    );

    const pokemon = await reponsePokemon.json();
    const reponseDesc = await fetch(pokemon.species.url);
    if (!reponseDesc.ok) {
      throw new Error("Erreur PokéAPI description");
    }

    const desc = await reponseDesc.json();
    afficherPokemon(pokemon, desc);
  }
  catch {
    description.textContent = "Impossible de charger les données du Pokémon.";
  }
}

chargerPokemon("890");
