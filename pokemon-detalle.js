const container = document.getElementById("detalle-container");
const poke = JSON.parse(localStorage.getItem("pokemon"));

if (poke) {
    const primaryType = poke.types[0];
    const typeVar = primaryType.toLowerCase().replace('é', 'e').replace('í', 'i');

    // Fallback de imagen por si falla el artwork oficial
    const fallbackImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`;

    container.innerHTML = `
        <div class="detail-card">
            <div class="detail-image">
                <img src="${poke.image}" alt="${poke.name}" 
                     onerror="this.onerror=null; this.src='${fallbackImage}';">
            </div>
            
            <div class="detail-info">
                <h2>${poke.name}</h2>
                
                <div class="detail-grid">
                    <p><span>Tipo Principal</span> <b>${primaryType.charAt(0).toUpperCase() + primaryType.slice(1)}</b></p>
                    <p><span>Habilidades</span> <b>${poke.abilities.join(', ')}</b></p>
                    <p><span>Vida (HP)</span> <b>${poke.stats.vida}</b></p>
                    <p><span>Ataque</span> <b>${poke.stats.ataque}</b></p>
                    <p><span>Defensa</span> <b>${poke.stats.defensa}</b></p>
                    <p><span>At. Especial</span> <b>${poke.stats.at_especial}</b></p>
                    <p><span>Def. Especial</span> <b>${poke.stats.def_especial}</b></p>
                    <p><span>Velocidad</span> <b>${poke.stats.velocidad}</b></p>
                    <p><span>Peso</span> <b>${poke.weight} kg</b></p>
                    <p><span>Altura</span> <b>${poke.height} m</b></p>
                </div>
            </div>
        </div>
    `;

    // Cambiar dinámicamente el color del borde superior según el tipo
    document.querySelector('.detail-card').style.borderTop = `5px solid var(--${typeVar}, var(--primary))`;

} else {
    container.innerHTML = `<p style="text-align:center;">No se encontró información del Pokemon. <a href="pokemon.html">Volver</a></p>`;
}
