const container = document.getElementById('list-container');

const traducciones = {
    species: {
        'human': 'Humano', 'half-giant': 'Semi-gigante', 'werewolf': 'Hombre lobo', 'cat': 'Gato',
        'goblin': 'Duende', 'owl': 'Búho', 'ghost': 'Fantasma', 'poltergeist': 'Poltergeist',
        'three-headed dog': 'Perro de 3 cabezas', 'dragon': 'Dragón', 'centaur': 'Centauro',
        'house-elf': 'Elfo doméstico', 'acromantula': 'Acromántula', 'hippogriff': 'Hipogrifo',
        'giant': 'Gigante', 'vampire': 'Vampiro', 'half-human': 'Semi-humano'
    },
    ancestry: {
        'half-blood': 'Mestizo', 'muggleborn': 'Nacido Muggle', 'pure-blood': 'Sangre Pura',
        'squib': 'Squib', 'muggle': 'Muggle'
    },
    colors: {
        'green': 'Verde', 'brown': 'Marrón', 'blue': 'Azul', 'grey': 'Gris', 'black': 'Negro',
        'red': 'Rojo', 'yellow': 'Amarillo', 'pale': 'Pálido', 'white': 'Blanco', 'blonde': 'Rubio',
        'blond': 'Rubio', 'bald': 'Calvo', 'silver': 'Plateado', 'silvery': 'Plateado',
        'sandy': 'Arena', 'dark': 'Oscuro', 'hazel': 'Avellana', 'auburn': 'Castaño rojizo'
    },
    patronus: {
        'stag': 'Ciervo', 'otter': 'Nutria', 'Jack Russell terrier': 'Jack Russell Terrier',
        'doe': 'Cierva', 'swan': 'Cisne', 'hare': 'Liebre', 'horse': 'Caballo', 'wolf': 'Lobo',
        'weasel': 'Comadreja', 'lynx': 'Lince', 'fox': 'Zorro', 'boar': 'Jabalí', 'goat': 'Cabra',
        'cat': 'Gato', 'non-corporeal': 'Incorpóreo'
    },
    wood: {
        'holly': 'Acebo', 'vine': 'Vid', 'ash': 'Fresno', 'willow': 'Sauce', 'elder': 'Saúco',
        'yew': 'Tejo', 'mahogany': 'Caoba', 'cherry': 'Cerezo', 'oak': 'Roble', 'elm': 'Olmo',
        'cedar': 'Cedro', 'hornbeam': 'Carpe', 'chestnut': 'Castaño', 'fir': 'Abeto',
        'hawthorn': 'Espino', 'maple': 'Arce', 'pine': 'Pino', 'birch': 'Abedul', 'rowan': 'Serbal',
        'hazel': 'Avellano', 'cypress': 'Ciprés', 'walnut': 'Nogal'
    },
    core: {
        'phoenix feather': 'Pluma de fénix', 'dragon heartstring': 'Fibra de corazón de dragón',
        'unicorn hair': 'Pelo de unicornio', 'unicorn tail-hair': 'Pelo de cola de unicornio',
        'thestral tail hair': 'Pelo de cola de Thestral'
    }
};

function traducir(categoria, valor) {
    if (!valor) return null;
    const valLower = valor.toLowerCase();
    return traducciones[categoria] && traducciones[categoria][valLower] ? traducciones[categoria][valLower] : valor;
}

async function getCharacters() {
    container.innerHTML = `<div style="text-align:center; padding:50px; width:100%;"><h2 style="color:var(--primary);">Cargando personajes mágicos...</h2></div>`;
    console.log("--- PASO 1: Solicitando datos... ---");

    try {
        const response = await fetch('https://hp-api.onrender.com/api/characters');
        const data = await response.json();

        const withImage = data.filter(c => c.image !== "").slice(0, 25);
        const hidden = data.filter(c => c.image === "").slice(0, 5);
        const limitedData = [...withImage, ...hidden].sort((a, b) => (a.house || "").localeCompare(b.house || ""));

        console.log("--- PASO 2: Array de objetos recibido ---");
        console.table(limitedData);

        const groupedByHouse = {};

        limitedData.forEach(char => {
            const house = char.house || 'Ninguna';
            if (!groupedByHouse[house]) {
                groupedByHouse[house] = [];
            }
            groupedByHouse[house].push(char);
        });

        for (const house in groupedByHouse) {
            const houseSection = document.createElement('div');
            houseSection.className = 'house-section';
            houseSection.dataset.house = house;

            const title = document.createElement('h2');
            title.className = 'house-title';
            title.textContent = house;
            houseSection.appendChild(title);

            const houseGrid = document.createElement('div');
            houseGrid.className = 'house-grid';

            groupedByHouse[house].forEach((char, index) => {
                console.log(`Renderizando fila #${index + 1} de ${house}:`, char.name);
                const row = createRowElement(char);
                houseGrid.appendChild(row);
            });

            houseSection.appendChild(houseGrid);
            container.appendChild(houseSection);
        }

    } catch (error) {
        console.error("Error cargando la API:", error);
    }
}

function createRowElement(char) {
    const row = document.createElement('div');
    const houseClass = (char.house || 'None').toLowerCase();
    row.className = `row-card house-${houseClass}`;

    // Inline style for house variables in case they aren't in CSS yet, 
    // but better to rely on classes. 
    // I'll add specific colors to the style.css if missing, 
    // but for now let's use the CSS variables I defined.

    row.innerHTML = `
        <div class="card-image">
            <img src="${char.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(char.name)}&background=0a0a0b&color=d3a625&size=500&font-size=0.33`}" 
                 alt="${char.name}" loading="lazy">
        </div>
        <div class="info">
            <h2>${char.name}</h2>
            <div class="meta">
                <p><span>Casa</span> <b>${char.house || 'Ninguna'}</b></p>
                <p><span>Actor</span> <b>${char.actor || '—'}</b></p>
                <p><span>Especie</span> <b>${traducir('species', char.species) || '—'}</b></p>
                <p><span>Estado</span> <b>${char.alive ? 'Vivo' : 'Fallecido'}</b></p>
            </div>
        </div>
    `;

    row.addEventListener('click', () => {
        localStorage.setItem('character', JSON.stringify(char));
        window.location.href = "personaje.html";
    });

    return row;
}

function showCharacterDetail(char) {
    const homeView = document.getElementById('home-view');
    const detailView = document.getElementById('detail-view');
    const characterDetail = document.getElementById('character-detail');

    characterDetail.innerHTML = `
        <div class="full-card" style="background: rgba(20, 20, 20, 0.9); padding: 40px; border-radius: 20px; border-top: 5px solid #d3a625; box-shadow: 0 10px 30px rgba(0,0,0,0.8); text-align: center;">
            <img src="${char.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(char.name)}&background=0a0a0b&color=d3a625&size=500&font-size=0.33`}" 
                 style="width: 250px; height: 350px; border-radius: 15px; border: 4px solid #d3a625; object-fit: cover; margin-bottom: 20px;">
            
            <h2 style="font-size: 3em; color: #d3a625; font-family: 'Cinzel', serif;">${char.name}</h2>
            
            <div class="detail-grid">
                <p><b>Casa:</b> ${char.house || 'Ninguna'}</p>
                <p><b>Actor:</b> ${char.actor || 'Desconocido'}</p>
                <p><b>Especie:</b> ${traducir('species', char.species) || 'Desconocida'}</p>
                <p><b>Ascendencia:</b> ${traducir('ancestry', char.ancestry) || 'Desconocida'}</p>
                <p><b>Patronus:</b> ${traducir('patronus', char.patronus) || 'Ninguno'}</p>
                <p><b>Estado:</b> ${char.alive ? 'Vivo' : 'Fallecido'}</p>
                <p><b>Nacimiento:</b> ${char.dateOfBirth || 'Desconocida'}</p>
                <p><b>Ojos:</b> ${traducir('colors', char.eyeColour) || 'Desconocido'}</p>
                <p><b>Cabello:</b> ${traducir('colors', char.hairColour) || 'Desconocido'}</p>
            </div>
        </div>
    `;

    homeView.style.display = 'none';
    detailView.style.display = 'block';
    window.scrollTo(0, 0);
}

const backBtn = document.getElementById('back-btn');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        document.getElementById('home-view').style.display = 'block';
        document.getElementById('detail-view').style.display = 'none';
    });
}

const houseSelect = document.getElementById('house-select');
if (houseSelect) {
    houseSelect.addEventListener('change', (e) => {
        const selectedHouse = e.target.value;
        const sections = document.querySelectorAll('.house-section');

        sections.forEach(section => {
            if (selectedHouse === 'All' || section.dataset.house === selectedHouse) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });
}

getCharacters();