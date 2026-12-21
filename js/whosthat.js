let pokemon = Math.floor(Math.random() * 151) + 1;
let ids = [pokemon];
while (ids.length < 4) {
  const randomId = Math.floor(Math.random() * 151) + 1;
  if (!ids.includes(randomId)) {
    ids.push(randomId);
  }
}
let id1 = ids[1];
let id2 = ids[2];
let id3 = ids[3];
let bonnerep = "";

const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
const options = { method: 'GET' };

async function getpokename(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const data = await response.json();
  const nomFr = data.names.find((n) => n.language.name === "fr");

  return nomFr ? nomFr.name : data.name;
}

async function SpritePokemon() {
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
  console.log(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon}.png`);

  bonnerep = await getpokename(pokemon)
  const nom1 = await getpokename(id1)
  const nom2 = await getpokename(id2)
  const nom3 = await getpokename(id3)

  const propositions = [bonnerep, nom1, nom2, nom3];
  propositions.sort(() => Math.random() - 0.5)
  console.log(propositions)

  const boutons = document.querySelectorAll("#propal button");
  boutons.forEach((bouton, index) => {
    bouton.textContent = propositions[index]
  });

  document.querySelector("#pokemon-img").src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon}.png`;
}

function Vrai(boutton) {
  document.querySelector("#pokemon-img").style.filter = "brightness(1)";
  if (boutton.textContent == bonnerep) {
    console.log("bonne réponse");
    boutton.style.backgroundColor = "#2ecc71";
    boutton.style.borderColor = "#2ecc71";
    boutton.style.color = "white";
    document.querySelector("#comment").textContent = `Bien joué, c'est la bonne réponse`
  }
  else {
    console.log("mauvaise reponse")
    boutton.style.backgroundColor = "#c81e32";
    boutton.style.borderColor = "#c81e32";
    boutton.style.color = "white";
    document.querySelector("#comment").textContent = `Dommage! C'était ${bonnerep}, réessaie dans quelques instants`
  }
  setTimeout(() => {
    location.reload();
  }, 3000);
}

SpritePokemon();
