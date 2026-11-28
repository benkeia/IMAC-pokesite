
let container = document.querySelector(".container");


// récupère tous les éléments d'un type donné (ne fonctionne pas pour certains types)
async function fetchElement(type, limit) {
  const url = 'https://pokeapi.co/api/v2/' + type + '/?limit=' + limit;
  const options = {method: 'GET', };

  try {
    const response = await fetch(url, options);
    const data = await response.json();

    console.log(data);
    
    // boucle pour afficher le nom des éléments à l'écran
    for(const element of data.results){
      let sprite = '';
      const new_response = await fetch(element.url, options);
      const object_data = await new_response.json();

      //affiche un sprite si on demande la liste des pokémons
      if(type == "pokemon"){
        sprite = `
        <img class='object-sprite'
        src='${object_data.sprites.front_default}'
        alt='${object_data.name}'
        loading='lazy'>`;
      }
      
      container.innerHTML += `
      <div class='object'>
      <p class='object-number'>No. ${object_data.id}</p>
        ${sprite}
        <p class='object-name'>${object_data.name}</p>
        </div>
        `;

        console.log(object_data);
      }
      
  } catch (error) {
    console.error(error);
  }
}

// on fetch des pokémons
fetchElement("pokemon", 200);
