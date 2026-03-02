const container = document.getElementById("detalle-container");
const char = JSON.parse(localStorage.getItem("character"));

function traducir(categoria, valor) {
    const traducciones = {
        species: { 'human': 'Humano', 'half-giant': 'Semi-gigante', 'werewolf': 'Hombre lobo', 'cat': 'Gato' },
        ancestry: { 'half-blood': 'Mestizo', 'muggleborn': 'Nacido Muggle', 'pure-blood': 'Sangre Pura' },
        colors: { 'green': 'Verde', 'brown': 'Marrón', 'blue': 'Azul', 'grey': 'Gris', 'black': 'Negro' }
    };
    if (!valor) return null;
    const valLower = valor.toLowerCase();
    return traducciones[categoria] && traducciones[categoria][valLower] ? traducciones[categoria][valLower] : valor;
}

if (char) {
    container.innerHTML = `
        <div class="photo-detail-container fade-in">
            <div class="photo-card glass-panel" style="border-top: 4px solid var(--primary);">
                <div class="photo-large-frame" style="border-radius: 20px; overflow: hidden; border: 3px solid var(--primary);">
                    <img src="${char.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(char.name)}&background=0a0a0b&color=d3a625&size=600&font-size=0.33`}" 
                         alt="${char.name}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
            </div>
            
            <div class="detail-info">
                <h2>${char.name}</h2>
                
                <div class="detail-grid">
                    <p><span>Casa</span> <b>${char.house || 'Ninguna'}</b></p>
                    <p><span>Actor</span> <b>${char.actor || 'Desconocido'}</b></p>
                    <p><span>Especie</span> <b>${traducir('species', char.species) || 'Desconocida'}</b></p>
                    <p><span>Ascendencia</span> <b>${traducir('ancestry', char.ancestry) || 'Desconocida'}</b></p>
                    <p><span>Patronus</span> <b>${char.patronus || 'Ninguno'}</b></p>
                    <p><span>Estado</span> <b>${char.alive ? 'Vivo' : 'Fallecido'}</b></p>
                    <p><span>Nacimiento</span> <b>${char.dateOfBirth || 'Desconocida'}</b></p>
                    <p><span>Ojos</span> <b>${traducir('colors', char.eyeColour) || 'Desconocido'}</b></p>
                    <p><span>Cabello</span> <b>${traducir('colors', char.hairColour) || 'Desconocido'}</b></p>
                </div>
            </div>
        </div>
    `;
} else {
    container.innerHTML = `<p style="text-align:center;">No se encontró información del personaje. <a href="index.html">Volver</a></p>`;
}
