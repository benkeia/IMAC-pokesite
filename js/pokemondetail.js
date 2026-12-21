const carte = document.getElementById("carte");
const numero = document.getElementById("numero");
const typeIcone = document.getElementById("type-icone");
const image = document.getElementById("image");
const nom = document.getElementById("nom");
const types = document.getElementById("types");
const mesures = document.getElementById("mesures");
const description = document.getElementById("description");
const attaquesListe = document.getElementById("attaques-liste");
const btnVoirPlus = document.getElementById("btn-voir-plus");
let indexAttaques = 0;

const nomsTypes = {
  normal: "Normal",
  fire: "Feu",
  water: "Eau",
  electric: "Électrik",
  grass: "Plante",
  ice: "Glace",
  fighting: "Combat",
  poison: "Poison",
  ground: "Sol",
  flying: "Vol",
  psychic: "Psy",
  bug: "Insecte",
  rock: "Roche",
  ghost: "Spectre",
  dragon: "Dragon",
  dark: "Ténèbres",
  steel: "Acier",
  fairy: "Fée",
};

async function chargerAttaques(pokemon) {
  const lot = pokemon.moves.slice(indexAttaques, indexAttaques + 10);
  btnVoirPlus.disabled = true;
  btnVoirPlus.textContent = "Chargement...";

  try {
    for (const entree of lot) {
      const reponse = await fetch(entree.move.url);
      if (!reponse.ok) {
        throw new Error("Erreur PokéAPI attaque");
      }

      const attaque = await reponse.json();
      const ligne = document.createElement("li");
      ligne.classList.add("attaque");

      const typeAttaque = document.createElement("span");
      typeAttaque.classList.add("attaque-type", "type-" + attaque.type.name);
      typeAttaque.textContent =
        nomsTypes[attaque.type.name] || attaque.type.name;

      const nomAttaque = document.createElement("strong");
      const nomFrancais = attaque.names.find(function (entree) {
        return entree.language.name === "fr";
      });
      nomAttaque.textContent = nomFrancais ? nomFrancais.name : attaque.name;

      const precision = document.createElement("span");
      precision.textContent =
        "Précision : " +
        (attaque.accuracy === null ? "—" : attaque.accuracy + "%");

      const puissance = document.createElement("span");
      puissance.textContent =
        "Puissance : " + (attaque.power === null ? "—" : attaque.power);

      ligne.append(typeAttaque, nomAttaque, precision, puissance);
      attaquesListe.appendChild(ligne);
    }

    indexAttaques += lot.length;
    if (indexAttaques >= pokemon.moves.length) {
      btnVoirPlus.style.display = "none";
    } else {
      btnVoirPlus.disabled = false;
      btnVoirPlus.textContent = "Voir plus";
    }
  } catch {
    const erreur = document.createElement("li");
    erreur.textContent = "Impossible de charger les attaques.";
    attaquesListe.appendChild(erreur);
    btnVoirPlus.disabled = false;
    btnVoirPlus.textContent = "Voir plus";
  }
}

function afficherPokemon(pokemon, desc) {
  numero.textContent = "#" + String(pokemon.id).padStart(4, "0");
  image.src = pokemon.sprites.other["official-artwork"].front_default;

  const nomFrancais = desc.names.find(function (entree) {
    return entree.language.name === "fr";
  });
  const nomAffiche = nomFrancais ? nomFrancais.name : pokemon.name;

  nom.textContent = nomAffiche;
  image.alt = nomAffiche;
  document.title = nomAffiche + " - Pokésite";

  types.innerHTML = "";
  pokemon.types.forEach(function (typePokemon) {
    const badge = document.createElement("li");
    badge.classList.add("type", "type-" + typePokemon.type.name);
    badge.textContent =
      nomsTypes[typePokemon.type.name] || typePokemon.type.name;
    types.appendChild(badge);
  });

  carte.dataset.type = pokemon.types[0].type.name;
  typeIcone.src = "assets/icons/types/" + carte.dataset.type + ".svg";

  const numeroGen = desc.generation.name
    .replace("generation-", "")
    .toUpperCase();

  mesures.textContent =
    "Génération " +
    numeroGen +
    " / Taille : " +
    pokemon.height / 10 +
    " m / Poids : " +
    pokemon.weight / 10 +
    " kg";

  const entreeDescription = desc.flavor_text_entries.find(function (entree) {
    return entree.language.name === "fr";
  });

  description.textContent = entreeDescription
    ? entreeDescription.flavor_text.replace(/[\n\f\r]/g, " ")
    : "Description indisponible.";

  const nomsStats = {
    hp: "PV",
    attack: "Attaque",
    defense: "Défense",
    "special-attack": "Atq. Spé",
    "special-defense": "Déf. Spé",
    speed: "Vitesse",
  };

  const statistiques = pokemon.stats.map(function (stat) {
    return {
      label: nomsStats[stat.stat.name] || stat.stat.name,
      value: stat.base_stat,
    };
  });

  const svg = document.getElementById("pokemon-radar");
  const couleurType = getComputedStyle(carte).getPropertyValue("--base").trim();
  createRadarChart(svg, statistiques, couleurType);

  chargerAttaques(pokemon);
  btnVoirPlus.addEventListener("click", function () {
    chargerAttaques(pokemon);
  });
}

async function chargerPokemon(nomPokemon) {
  try {
    const reponsePokemon = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + nomPokemon,
    );

    const pokemon = await reponsePokemon.json();
    const reponseDesc = await fetch(pokemon.species.url);
    if (!reponseDesc.ok) {
      throw new Error("Erreur PokéAPI description");
    }

    const desc = await reponseDesc.json();
    afficherPokemon(pokemon, desc);
  } catch {
    description.textContent = "Impossible de charger les données du Pokémon.";
  }
}

const params = new URLSearchParams(window.location.search);
const idPokemon = params.get("id") || "1";
chargerPokemon(idPokemon);
