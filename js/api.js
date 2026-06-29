

 export async function fetchData(pokemonInput){
  // console.log(pokemonInput);
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonInput}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    // console.log(data);
    
    return data;

  } catch (error) {
    console.error('Error fetching data:', error);
    return;
  }
}



