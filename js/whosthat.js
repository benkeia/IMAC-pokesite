let pokemon = Math.floor(Math.random() * 151);

let option1 = Math.floor(Math.random() * 151);
let option2 = Math.floor(Math.random() * 151);
let option3 = Math.floor(Math.random() * 151);

const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
const options = {method: 'GET' };

async function SpritePokemon() {
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
  console.log(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon}.png`);

  const propositions = {pokemon, option1, option2, option3};
  console.log(propositions)

  /*const responsegen = (bouttonrep) => {
      const{img, bonnerep} = bouttonrep;
      let options=randomShuffle(populationOptions(bonnerep));

      CSSContainerRule.innerHTML =`
      <div class = "quizz">
      <p class="num">
      Quel est ce pokemon ?
      </p>
      <div class="question">
          <img class="pokemon-image" src="${img}"/>
      </div>
      <div class="options">
        <button class="option" onclick="checker(event)""> ${option[0]}</button>
      </div>    <div class="options">
        <button class="option" onclick="checker(event)""> ${option[1]}</button>
      </div>    <div class="options">
        <button class="option" onclick="checker(event)""> ${option[2]}</button>
      </div>    <div class="options">
        <button class="option" onclick="checker(event)""> ${option[3]}</button>
      </div>`

  }*/
}

SpritePokemon();
