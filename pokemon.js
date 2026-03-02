const container = document.getElementById('pokemon-list-container');
const typeSelect = document.getElementById('type-select');

const pokemonData = [
    {
        "id": 1,
        "name": "Bulbasaur",
        "types": ["planta", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
        "stats": {
            "vida": 45,
            "ataque": 49,
            "defensa": 49,
            "at_especial": 65,
            "def_especial": 65,
            "velocidad": 45
        },
        "abilities": ["espesura", "clorofila"],
        "weight": 6.9,
        "height": 0.7
    },
    {
        "id": 2,
        "name": "Ivysaur",
        "types": ["planta", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png",
        "stats": {
            "vida": 60,
            "ataque": 62,
            "defensa": 63,
            "at_especial": 80,
            "def_especial": 80,
            "velocidad": 60
        },
        "abilities": ["espesura", "clorofila"],
        "weight": 13.0,
        "height": 1.0
    },
    {
        "id": 3,
        "name": "Venusaur",
        "types": ["planta", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
        "stats": {
            "vida": 80,
            "ataque": 82,
            "defensa": 83,
            "at_especial": 100,
            "def_especial": 100,
            "velocidad": 80
        },
        "abilities": ["espesura", "clorofila"],
        "weight": 100.0,
        "height": 2.0
    },
    {
        "id": 4,
        "name": "Charmander",
        "types": ["fuego"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
        "stats": {
            "vida": 39,
            "ataque": 52,
            "defensa": 43,
            "at_especial": 60,
            "def_especial": 50,
            "velocidad": 65
        },
        "abilities": ["mar llamas", "poder solar"],
        "weight": 8.5,
        "height": 0.6
    },
    {
        "id": 5,
        "name": "Charmeleon",
        "types": ["fuego"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png",
        "stats": {
            "vida": 58,
            "ataque": 64,
            "defensa": 58,
            "at_especial": 80,
            "def_especial": 65,
            "velocidad": 80
        },
        "abilities": ["mar llamas", "poder solar"],
        "weight": 19.0,
        "height": 1.1
    },
    {
        "id": 6,
        "name": "Charizard",
        "types": ["fuego", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
        "stats": {
            "vida": 78,
            "ataque": 84,
            "defensa": 78,
            "at_especial": 109,
            "def_especial": 85,
            "velocidad": 100
        },
        "abilities": ["mar llamas", "poder solar"],
        "weight": 90.5,
        "height": 1.7
    },
    {
        "id": 7,
        "name": "Squirtle",
        "types": ["agua"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
        "stats": {
            "vida": 44,
            "ataque": 48,
            "defensa": 65,
            "at_especial": 50,
            "def_especial": 64,
            "velocidad": 43
        },
        "abilities": ["torrente", "cura lluvia"],
        "weight": 9.0,
        "height": 0.5
    },
    {
        "id": 8,
        "name": "Wartortle",
        "types": ["agua"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png",
        "stats": {
            "vida": 59,
            "ataque": 63,
            "defensa": 80,
            "at_especial": 65,
            "def_especial": 80,
            "velocidad": 58
        },
        "abilities": ["torrente", "cura lluvia"],
        "weight": 22.5,
        "height": 1.0
    },
    {
        "id": 9,
        "name": "Blastoise",
        "types": ["agua"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
        "stats": {
            "vida": 79,
            "ataque": 83,
            "defensa": 100,
            "at_especial": 85,
            "def_especial": 105,
            "velocidad": 78
        },
        "abilities": ["torrente", "cura lluvia"],
        "weight": 85.5,
        "height": 1.6
    },
    {
        "id": 10,
        "name": "Caterpie",
        "types": ["bicho"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png",
        "stats": {
            "vida": 45,
            "ataque": 30,
            "defensa": 35,
            "at_especial": 20,
            "def_especial": 20,
            "velocidad": 45
        },
        "abilities": ["polvo escudo", "fuga"],
        "weight": 2.9,
        "height": 0.3
    },
    {
        "id": 11,
        "name": "Metapod",
        "types": ["bicho"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/11.png",
        "stats": {
            "vida": 50,
            "ataque": 20,
            "defensa": 55,
            "at_especial": 25,
            "def_especial": 25,
            "velocidad": 30
        },
        "abilities": ["mudar"],
        "weight": 9.9,
        "height": 0.7
    },
    {
        "id": 12,
        "name": "Butterfree",
        "types": ["bicho", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/12.png",
        "stats": {
            "vida": 60,
            "ataque": 45,
            "defensa": 50,
            "at_especial": 90,
            "def_especial": 80,
            "velocidad": 70
        },
        "abilities": ["ojo compuesto", "cromolente"],
        "weight": 32.0,
        "height": 1.1
    },
    {
        "id": 13,
        "name": "Weedle",
        "types": ["bicho", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/13.png",
        "stats": {
            "vida": 40,
            "ataque": 35,
            "defensa": 30,
            "at_especial": 20,
            "def_especial": 20,
            "velocidad": 50
        },
        "abilities": ["polvo escudo", "fuga"],
        "weight": 3.2,
        "height": 0.3
    },
    {
        "id": 14,
        "name": "Kakuna",
        "types": ["bicho", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/14.png",
        "stats": {
            "vida": 45,
            "ataque": 25,
            "defensa": 50,
            "at_especial": 25,
            "def_especial": 25,
            "velocidad": 35
        },
        "abilities": ["mudar"],
        "weight": 10.0,
        "height": 0.6
    },
    {
        "id": 15,
        "name": "Beedrill",
        "types": ["bicho", "veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/15.png",
        "stats": {
            "vida": 65,
            "ataque": 90,
            "defensa": 40,
            "at_especial": 45,
            "def_especial": 80,
            "velocidad": 75
        },
        "abilities": ["enjambre", "francotirador"],
        "weight": 29.5,
        "height": 1.0
    },
    {
        "id": 16,
        "name": "Pidgey",
        "types": ["normal", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/16.png",
        "stats": {
            "vida": 40,
            "ataque": 45,
            "defensa": 40,
            "at_especial": 35,
            "def_especial": 35,
            "velocidad": 56
        },
        "abilities": ["vista lince", "tumbos", "sacapecho"],
        "weight": 1.8,
        "height": 0.3
    },
    {
        "id": 17,
        "name": "Pidgeotto",
        "types": ["normal", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/17.png",
        "stats": {
            "vida": 63,
            "ataque": 60,
            "defensa": 55,
            "at_especial": 50,
            "def_especial": 50,
            "velocidad": 71
        },
        "abilities": ["vista lince", "tumbos", "sacapecho"],
        "weight": 30.0,
        "height": 1.1
    },
    {
        "id": 18,
        "name": "Pidgeot",
        "types": ["normal", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
        "stats": {
            "vida": 83,
            "ataque": 80,
            "defensa": 75,
            "at_especial": 70,
            "def_especial": 70,
            "velocidad": 101
        },
        "abilities": ["vista lince", "tumbos", "sacapecho"],
        "weight": 39.5,
        "height": 1.5
    },
    {
        "id": 19,
        "name": "Rattata",
        "types": ["normal"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/19.png",
        "stats": {
            "vida": 30,
            "ataque": 56,
            "defensa": 35,
            "at_especial": 25,
            "def_especial": 35,
            "velocidad": 72
        },
        "abilities": ["fuga", "agallas", "entusiasmo"],
        "weight": 3.5,
        "height": 0.3
    },
    {
        "id": 20,
        "name": "Raticate",
        "types": ["normal"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/20.png",
        "stats": {
            "vida": 55,
            "ataque": 81,
            "defensa": 60,
            "at_especial": 50,
            "def_especial": 70,
            "velocidad": 97
        },
        "abilities": ["fuga", "agallas", "entusiasmo"],
        "weight": 18.5,
        "height": 0.7
    },
    {
        "id": 21,
        "name": "Spearow",
        "types": ["normal", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/21.png",
        "stats": {
            "vida": 40,
            "ataque": 60,
            "defensa": 30,
            "at_especial": 31,
            "def_especial": 31,
            "velocidad": 70
        },
        "abilities": ["vista lince", "francotirador"],
        "weight": 2.0,
        "height": 0.3
    },
    {
        "id": 22,
        "name": "Fearow",
        "types": ["normal", "volador"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/22.png",
        "stats": {
            "vida": 65,
            "ataque": 90,
            "defensa": 65,
            "at_especial": 61,
            "def_especial": 61,
            "velocidad": 100
        },
        "abilities": ["vista lince", "francotirador"],
        "weight": 38.0,
        "height": 1.2
    },
    {
        "id": 23,
        "name": "Ekans",
        "types": ["veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/23.png",
        "stats": {
            "vida": 35,
            "ataque": 60,
            "defensa": 44,
            "at_especial": 40,
            "def_especial": 54,
            "velocidad": 55
        },
        "abilities": ["intimidación", "mudar", "nerviosismo"],
        "weight": 6.9,
        "height": 2.0
    },
    {
        "id": 24,
        "name": "Arbok",
        "types": ["veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/24.png",
        "stats": {
            "vida": 60,
            "ataque": 95,
            "defensa": 69,
            "at_especial": 65,
            "def_especial": 79,
            "velocidad": 80
        },
        "abilities": ["intimidación", "mudar", "nerviosismo"],
        "weight": 65.0,
        "height": 3.5
    },
    {
        "id": 25,
        "name": "Pikachu",
        "types": ["eléctrico"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        "stats": {
            "vida": 35,
            "ataque": 55,
            "defensa": 40,
            "at_especial": 50,
            "def_especial": 50,
            "velocidad": 90
        },
        "abilities": ["electricidad estática", "pararrayos"],
        "weight": 6.0,
        "height": 0.4
    },
    {
        "id": 26,
        "name": "Raichu",
        "types": ["eléctrico"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/26.png",
        "stats": {
            "vida": 60,
            "ataque": 90,
            "defensa": 55,
            "at_especial": 90,
            "def_especial": 80,
            "velocidad": 110
        },
        "abilities": ["electricidad estática", "pararrayos"],
        "weight": 30.0,
        "height": 0.8
    },
    {
        "id": 27,
        "name": "Sandshrew",
        "types": ["tierra"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/27.png",
        "stats": {
            "vida": 50,
            "ataque": 75,
            "defensa": 85,
            "at_especial": 20,
            "def_especial": 30,
            "velocidad": 40
        },
        "abilities": ["velo arena", "ímpetu arena"],
        "weight": 12.0,
        "height": 0.6
    },
    {
        "id": 28,
        "name": "Sandslash",
        "types": ["tierra"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/28.png",
        "stats": {
            "vida": 75,
            "ataque": 100,
            "defensa": 110,
            "at_especial": 45,
            "def_especial": 55,
            "velocidad": 65
        },
        "abilities": ["velo arena", "ímpetu arena"],
        "weight": 29.5,
        "height": 1.0
    },
    {
        "id": 29,
        "name": "Nidoran F",
        "types": ["veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/29.png",
        "stats": {
            "vida": 55,
            "ataque": 47,
            "defensa": 52,
            "at_especial": 40,
            "def_especial": 40,
            "velocidad": 41
        },
        "abilities": ["punto tóxico", "rivalidad", "entusiasmo"],
        "weight": 7.0,
        "height": 0.4
    },
    {
        "id": 30,
        "name": "Nidorina",
        "types": ["veneno"],
        "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/30.png",
        "stats": {
            "vida": 70,
            "ataque": 62,
            "defensa": 67,
            "at_especial": 55,
            "def_especial": 55,
            "velocidad": 56
        },
        "abilities": ["punto tóxico", "rivalidad", "entusiasmo"],
        "weight": 20.0,
        "height": 0.8
    }
];

function loadPokemon() {
    if (!container) return;
    container.innerHTML = ''; // Limpiar antes de cargar

    const groupedByType = {};
    const allTypes = new Set();

    pokemonData.forEach(poke => {
        const type = poke.types[0];
        allTypes.add(type);
        if (!groupedByType[type]) {
            groupedByType[type] = [];
        }
        groupedByType[type].push(poke);
    });

    // Poblar filtro
    if (typeSelect && typeSelect.options.length <= 1) {
        Array.from(allTypes).sort().forEach(type => {
            const option = document.createElement('option');
            option.value = type;
            option.textContent = type.charAt(0).toUpperCase() + type.slice(1);
            typeSelect.appendChild(option);
        });
    }

    for (const type in groupedByType) {
        const section = document.createElement('div');
        section.className = 'house-section';
        section.dataset.type = type;

        const title = document.createElement('h2');
        title.className = 'house-title';
        title.textContent = type.charAt(0).toUpperCase() + type.slice(1);
        section.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'house-grid';

        groupedByType[type].forEach(poke => {
            const card = createPokemonCard(poke);
            grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
    }
}

function createPokemonCard(poke) {
    const card = document.createElement('div');
    const primaryType = poke.types[0];
    const typeClass = primaryType.toLowerCase().replace('é', 'e').replace('í', 'i');
    card.className = `row-card type-${typeClass}`;

    // Fallback de imagen por si falla el artwork oficial
    const fallbackImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`;

    card.innerHTML = `
        <div class="card-image">
            <img src="${poke.image}" alt="${poke.name}" loading="lazy" 
                 onerror="this.onerror=null; this.src='${fallbackImage}';">
        </div>
        <div class="info">
            <h2>${poke.name}</h2>
            <div class="meta">
                <p><span>Tipo</span> <b>${primaryType.charAt(0).toUpperCase() + primaryType.slice(1)}</b></p>
                <p><span>Vida</span> <b>${poke.stats.vida}</b></p>
                <p><span>Ataque</span> <b>${poke.stats.ataque}</b></p>
                <p><span>Defensa</span> <b>${poke.stats.defensa}</b></p>
                <p><span>At. Especial</span> <b>${poke.stats.at_especial}</b></p>
            </div>
        </div>
    `;

    card.addEventListener('click', () => {
        localStorage.setItem('pokemon', JSON.stringify(poke));
        window.location.href = "pokemon-detalle.html";
    });

    return card;
}

if (typeSelect) {
    typeSelect.addEventListener('change', (e) => {
        const selectedType = e.target.value;
        const sections = document.querySelectorAll('.house-section');

        sections.forEach(section => {
            if (selectedType === 'All' || section.dataset.type === selectedType) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });
}

loadPokemon();
