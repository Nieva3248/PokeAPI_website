import {fetchData} from './api.js';
import {loadStarters} from './starterPokemons.js';



 export function addPokemonCard(card) {
  const cardContainer = document.getElementById('cardContainer');
  cardContainer.append(card);
}


loadStarters();

// Set current year
// document.getElementById('year').textContent = new Date().getFullYear();