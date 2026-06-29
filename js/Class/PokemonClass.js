
export class Pokemon {

  constructor(data) { // From the POOKEAPI
    this.id     = data.id;
    this.name   = data.name;
    this.types  = data.types.map(t => t.type.name);
    this.sprite = data.sprites.other['official-artwork'].front_default;
  }


  createCard() {
  // Outer card wrapper
  const card = document.createElement('div');
  card.className = 'poke-card';

  // Sprite
  const img = document.createElement('img');
  img.src = this.sprite;
  img.alt = this.name;
  img.className = 'poke-card__sprite';

  // Name
  const name = document.createElement('p');
  name.textContent = this.name;
  name.className = 'poke-card__name';

  // Types container
  const typesContainer = document.createElement('div');
  typesContainer.className = 'poke-card__types';

  // Individual type badge for each type
  this.types.forEach(type => {
    const badge = document.createElement('span');
    badge.textContent = type;
    badge.className = `poke-card__badge poke-card__badge--${type}`;
    typesContainer.appendChild(badge);
  });

  // Assemble
  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(typesContainer);

  //Make it clickable
  card.addEventListener('click', () => {
    console.log(`Clicked: ${this.name}`); // replace with whatever you want to happen
  });

  return card;
}
}

