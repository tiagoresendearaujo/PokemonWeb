

const SERVIDOR = 'https://pokemon-go-api.github.io/pokemon-go-api/api/pokedex.json'
const ElLista = document.querySelector('#lista')


fetch(SERVIDOR)
    .then(respostaBruta => respostaBruta.json())
    .then((pokemons) => {
        console.log(pokemons)
        pokemons.forEach(inserePokemon)
    })



function inserePokemon(pokemon){
    const pokemonEL = document.createElement('article');

    let imagem = (pokemon.assets === null ? (pokemon.assetForms.length === 0 ? " " : pokemon.assetForms[0].image) : pokemon.assets.image)
    let display = (pokemon.assets === null && pokemon.assetForms.length === 0) ? "visibility: hidden;" : "visibitily: visible;"

    pokemonEL.innerHTML = `
        <img class="imgpkm" src="${imagem}" alt="${pokemon.names.English}" style="${display}">
        <p class="numero">#${pokemon.dexNr}</p>
        <p class="nome">${pokemon.names.English}</p>
        <div class="tipos">
            <p class="tipo">${pokemon.primaryType.names.English}</p>
            ${pokemon.secondaryType ? `<p class="tipo">${pokemon.secondaryType.names.English}</p>` : ''}
        </div>
    `              
    ElLista.append(pokemonEL);
}