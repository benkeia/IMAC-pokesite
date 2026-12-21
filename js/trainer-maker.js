const assets = {};

async function loadAssets() {
  const response = await fetch("assets/trainer-maker/assets.json");
  const data = await response.json();
  const racine = data[0];

  // Pour chaque vue (front, back...)
  for (let i = 0; i < racine.contents.length; i++) {
    const view = racine.contents[i];
    assets[view.name] = {};

    // Pour chaque genre (male, female)
    for (let j = 0; j < view.contents.length; j++) {
      const gender = view.contents[j];
      assets[view.name][gender.name] = {};

      // Pour chaque couche (tops, bottoms, hair...)
      for (let k = 0; k < gender.contents.length; k++) {
        const layer = gender.contents[k];
        const fichiers = [];

        for (let l = 0; l < layer.contents.length; l++) {
          fichiers.push(layer.contents[l].name);
        }

        assets[view.name][gender.name][layer.name] = fichiers;
      }
    }
  }

  afficherApercu();
  afficherPeaux();
  afficherGrid("hair");
}

let dresseur = {
  gender: "female",
  base: "base-light.png",
  bottoms: "jeans-navy.png",
  tops: "hoodie-red.png",
  hair: "2-black.png",
  hats: "",
};

const calques = ["base", "bottoms", "tops", "hair", "hats"];

function deplacerPilule(conteneur) {
  const btnActif = conteneur.querySelector("button.actif");
  if (!btnActif) return;

  let pilule = conteneur.querySelector(".pilule");
  if (!pilule) {
    pilule = document.createElement("span");
    pilule.className = "pilule";
    conteneur.prepend(pilule);
  }

  pilule.style.width = btnActif.offsetWidth + "px";
  pilule.style.transform = "translateX(" + (btnActif.offsetLeft - 4) + "px)";
}

function majPilules() {
  deplacerPilule(document.querySelector(".gender-switch"));
  deplacerPilule(document.querySelector(".perso-carte nav"));
}

window.addEventListener("resize", majPilules);

function afficherApercu() {
  for (let i = 0; i < calques.length; i++) {
    const cat = calques[i];
    const img = document.getElementById("layer-" + cat);

    if (dresseur[cat]) {
      img.src = `assets/trainer-maker/front/${dresseur.gender}/${cat}/${dresseur[cat]}`;
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  }
}

let categorieActuelle = "hair";

function getModele(nomFichier) {
  const sansExt = nomFichier.replace(".png", "");
  const parts = sansExt.split("-");
  if (parts.length > 1) {
    return parts.slice(0, -1).join("-");
  }
  return sansExt;
}

const cacheImages = {};

function analyserImage(src) {
  if (cacheImages[src]) return cacheImages[src];

  cacheImages[src] = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, c.width, c.height);
      const data = imageData.data;
      const width = imageData.width;
      const height = imageData.height;

      let minX = width;
      let minY = height;
      let maxX = 0;
      let maxY = 0;
      const compteurs = {};

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          if (data[i + 3] < 128) continue;

          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;

          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (r + g + b < 45) continue;

          const qr = Math.min(255, Math.round(r / 16) * 16);
          const qg = Math.min(255, Math.round(g / 16) * 16);
          const qb = Math.min(255, Math.round(b / 16) * 16);
          const key = `${qr},${qg},${qb}`;
          compteurs[key] = (compteurs[key] || 0) + 1;
        }
      }

      let couleurMax = "180,180,180";
      let max = 0;
      for (const key in compteurs) {
        if (compteurs[key] > max) {
          max = compteurs[key];
          couleurMax = key;
        }
      }

      resolve({
        img: img,
        box: {
          x: minX,
          y: minY,
          w: Math.max(1, maxX - minX + 1),
          h: Math.max(1, maxY - minY + 1),
        },
        color: `rgb(${couleurMax})`,
      });
    };
    img.src = src;
  });

  return cacheImages[src];
}

function afficherPeaux() {
  const container = document.getElementById("skin-swatches");
  const bases = assets.front[dresseur.gender].base;
  container.innerHTML = "";

  for (let i = 0; i < bases.length; i++) {
    const fichier = bases[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pastille";
    btn.setAttribute("aria-label", fichier.replace(".png", ""));
    if (dresseur.base === fichier) btn.classList.add("actif");

    analyserImage(
      `assets/trainer-maker/front/${dresseur.gender}/base/${fichier}`,
    ).then((res) => {
      btn.style.backgroundColor = res.color;
    });

    btn.addEventListener("click", () => {
      dresseur.base = fichier;
      afficherApercu();
      const all = container.querySelectorAll(".pastille");
      for (let k = 0; k < all.length; k++) {
        all[k].classList.toggle("actif", k === i);
      }
    });

    container.appendChild(btn);
  }
}

function dessinerMiniature(thumb, src) {
  analyserImage(src).then((res) => {
    const ctx = thumb.getContext("2d");
    ctx.clearRect(0, 0, 64, 64);
    ctx.imageSmoothingEnabled = false;
    const scale = Math.min(54 / res.box.w, 54 / res.box.h);
    const dw = res.box.w * scale;
    const dh = res.box.h * scale;
    ctx.drawImage(
      res.img,
      res.box.x,
      res.box.y,
      res.box.w,
      res.box.h,
      (64 - dw) / 2,
      (64 - dh) / 2,
      dw,
      dh,
    );
  });
}

function afficherCouleurs(categorie, variantes) {
  const section = document.querySelector(".color-section");
  const container = document.getElementById("color-swatches");
  container.innerHTML = "";

  if (!variantes || variantes.length <= 1) {
    section.style.display = "none";
    return;
  }
  section.style.display = "block";

  for (let i = 0; i < variantes.length; i++) {
    const fichier = variantes[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pastille";
    btn.setAttribute("aria-label", fichier.replace(".png", ""));
    if (dresseur[categorie] === fichier) btn.classList.add("actif");

    analyserImage(
      `assets/trainer-maker/front/${dresseur.gender}/${categorie}/${fichier}`,
    ).then((res) => {
      btn.style.backgroundColor = res.color;
    });

    btn.addEventListener("click", () => {
      dresseur[categorie] = fichier;
      afficherApercu();
      const all = container.querySelectorAll(".pastille");
      for (let k = 0; k < all.length; k++) {
        all[k].classList.toggle("actif", k === i);
      }
      const miniatureActive = document.querySelector(
        "#assets-grid button.actif canvas",
      );
      if (miniatureActive) {
        dessinerMiniature(
          miniatureActive,
          `assets/trainer-maker/front/${dresseur.gender}/${categorie}/${fichier}`,
        );
      }
    });

    container.appendChild(btn);
  }
}

function afficherGrid(categorie) {
  categorieActuelle = categorie;
  const grid = document.getElementById("assets-grid");
  const liste = assets.front[dresseur.gender][categorie];
  grid.innerHTML = "";

  const groupes = {};
  for (let i = 0; i < liste.length; i++) {
    const f = liste[i];
    const modele = getModele(f);
    if (!groupes[modele]) groupes[modele] = [];
    groupes[modele].push(f);
  }

  let modeleActif = "";
  if (dresseur[categorie]) {
    modeleActif = getModele(dresseur[categorie]);
  }
  afficherCouleurs(categorie, groupes[modeleActif]);

  if (categorie === "hats") {
    const btnAucun = document.createElement("button");
    btnAucun.type = "button";
    btnAucun.textContent = "Aucun";
    if (!dresseur.hats) btnAucun.classList.add("actif");
    btnAucun.addEventListener("click", () => {
      dresseur.hats = "";
      afficherApercu();
      afficherGrid(categorie);
    });
    grid.appendChild(btnAucun);
  }

  for (const modele in groupes) {
    const variantes = groupes[modele];
    const estActif = modeleActif === modele;
    const fichierApercu = estActif ? dresseur[categorie] : variantes[0];

    const btn = document.createElement("button");
    btn.type = "button";
    if (estActif) btn.classList.add("actif");

    const thumb = document.createElement("canvas");
    thumb.width = 64;
    thumb.height = 64;
    dessinerMiniature(
      thumb,
      `assets/trainer-maker/front/${dresseur.gender}/${categorie}/${fichierApercu}`,
    );

    btn.appendChild(thumb);
    btn.addEventListener("click", () => {
      dresseur[categorie] = variantes[0];
      afficherApercu();
      afficherGrid(categorie);
    });
    grid.appendChild(btn);
  }

  const onglets = document.querySelectorAll("[data-cat]");
  for (let i = 0; i < onglets.length; i++) {
    onglets[i].classList.toggle("actif", onglets[i].dataset.cat === categorie);
  }
  deplacerPilule(document.querySelector(".perso-carte nav"));
}

const onglets = document.querySelectorAll("[data-cat]");
for (let i = 0; i < onglets.length; i++) {
  onglets[i].addEventListener("click", () => {
    afficherGrid(onglets[i].dataset.cat);
  });
}

const boutonsGenre = document.querySelectorAll("[data-gender]");
for (let i = 0; i < boutonsGenre.length; i++) {
  if (boutonsGenre[i].dataset.gender === dresseur.gender) {
    boutonsGenre[i].classList.add("actif");
  }
  boutonsGenre[i].addEventListener("click", () => {
    dresseur.gender = boutonsGenre[i].dataset.gender;

    for (let k = 0; k < boutonsGenre.length; k++) {
      boutonsGenre[k].classList.toggle(
        "actif",
        boutonsGenre[k].dataset.gender === dresseur.gender,
      );
    }
    deplacerPilule(document.querySelector(".gender-switch"));

    for (let j = 0; j < calques.length; j++) {
      const cat = calques[j];
      const liste = assets.front[dresseur.gender][cat];
      if (dresseur[cat] && !liste.includes(dresseur[cat])) {
        dresseur[cat] = liste[0];
      }
    }

    afficherApercu();
    afficherPeaux();
    afficherGrid(categorieActuelle);
  });
}

function aleatoire() {
  for (let i = 0; i < calques.length; i++) {
    const cat = calques[i];
    const liste = assets.front[dresseur.gender][cat];
    const index = Math.floor(Math.random() * liste.length);
    dresseur[cat] = liste[index];
  }
  afficherApercu();
  afficherPeaux();
  afficherGrid(categorieActuelle);
}

const inputNom = document.getElementById("trainer-name");
const enteteTitre = document.querySelector(".entete-titre");

if (inputNom && enteteTitre) {
  inputNom.addEventListener("input", () => {
    enteteTitre.textContent = inputNom.value.trim() || "Dresseur";
  });
}

function exporterPng() {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  for (let i = 0; i < calques.length; i++) {
    const img = document.getElementById("layer-" + calques[i]);
    if (img.style.display !== "none" && img.complete) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  }

  const nomFichier = (inputNom ? inputNom.value.trim() : "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-");
  const lien = document.createElement("a");
  lien.download = (nomFichier || "mon-dresseur") + ".png";
  lien.href = canvas.toDataURL("image/png");
  lien.click();
}

loadAssets();
majPilules();
