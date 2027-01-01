# Pokésite

Pokésite est un site web autour de l'univers de Pokémon développé dans le cadre de notre projet de fin de semestre de programmation web en IMAC1.

Tester en ligne : https://benkeia.github.io/IMAC-pokesite/

## Lancer le projet

Pour tester le site correctement en local, il faudra passer par un serveur HTTP.

Avec Python :

```bash
git clone https://github.com/benkeia/IMAC-pokesite.git
cd IMAC-pokesite
python3 -m http.server
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

Cela fonctionne également avec l'extension **Live Server** de VS Code ou avec **XAMPP**, **MAMP**…

## Pages du site

- `index.html` - Pokédex (liste des Pokémon triés et filtrés)
- `pokemondetail.html?id=1` - Fiche détaillée d'un Pokémon (numéro, artwork officiel, nom, description…)
- `trainer-maker.html` - Créateur de Sprite de dresseur Pokémon
- `whosthat.html` - Quiz « Who's that Pokémon ? »

## Ressources utilisées

- **PokéAPI** (https://pokeapi.co) - API utilisée pour récupérer toutes les informations sur les Pokémon
- **Sprites de dresseurs** (https://eeveeexpo.com/resources/317/) - Assets pixel art utilisés dans `trainer-maker.html`
- **Icônes des types** (https://github.com/duiker101/pokemon-type-svg-icons) - Icônes des types affichées en fond du bandeau sur `pokemondetail.html`
- **Google Fonts** - Font `Google Sans Flex`

## Équipe

- Baptiste ([@benkeia](https://github.com/benkeia))
- Mathias ([@Mathyazerty](https://github.com/Mathyazerty))
- Marwann ([@marwantrc](https://github.com/marwantrc))
- Camille ([@CamRhod](https://github.com/CamRhod))
