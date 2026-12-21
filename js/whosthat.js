let pokemon = Math.floor((Math.random() * 151));
let id1 = Math.floor((Math.random() * 151) + 1);
let id2 = Math.floor((Math.random() * 151) + 1);
let id3 = Math.floor((Math.random() * 151) + 1);

const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
const options = { method: 'GET' };

async function getpokename(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await response.json()

  return data.name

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
  if (boutton.textContent == bonnerep) {
    console.log("bonne réponse");
    boutton.style.backgroundColor = "#82FF2E"
    document.querySelector("#comment").textContent = `Bien joué, c'est la bonne réponse`
  }
  else {
    console.log("mauvaise reponse")
    boutton.style.backgroundColor = "#EB0800"
    document.querySelector("#comment").textContent = `Dommage! C'était ${bonnerep}, réessaies dans quelques instants`
  }
  setTimeout(() => {
    location.reload();
  }, 3000);
}

SpritePokemon();
