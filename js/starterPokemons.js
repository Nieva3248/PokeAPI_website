import {addPokemonCard} from "./index.js";
import {fetchData} from "./api.js";
import {Pokemon} from "./Class/PokemonClass.js";

// starterPokemon
function getRandomIds(count) {
  const ids = [];
  while (ids.length < count) {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    if (!ids.includes(randomId)) {  // avoid duplicates
      ids.push(randomId);
    }
  }
  return ids;
}


export async function loadStarters() {
  const ids = getRandomIds(49); // Starter pokemon counts && provides array of randomized ids

  const results = await Promise.all(
    ids.map(id => fetchData(id))
  );
  results.forEach(data => {
    const pokemon = new Pokemon(data); // Create object of PokemonClass
    const card = pokemon.createCard();
    addPokemonCard(card);
  });
}