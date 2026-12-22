// ========================================
// Saïvedge Usalem - ESO Orc Templier Guide
// Données Modulaires & Logique Interactive
// ========================================

document.addEventListener('DOMContentLoaded', function () {
  loadCharacter();
  loadEncyclopedia();
  loadKiffXP();
  loadThemes();
});

// === DONNÉES DU PERSONNAGE PRINCIPAL ===

function loadCharacter() {
  fetch('data/characters.json')
    .then(response => response.json())
    .then(data => {
      displayCharacter(data.characters.saivedge-usalem);
    })
    .catch(error => console.error('Erreur chargement personnage:', error));
}

function displayCharacter(character) {
  const title = document.querySelector('.hud-header .logo');
  if (title) {
    title.textContent = character.name;
  }
  
  const nameElement = document.querySelector('.rpg-character-name');
  if (nameElement) {
    nameElement.textContent = character.name;
  }
  
  const levelElement = document.querySelector('.rpg-eso-level');
  if (levelElement) {
    levelElement.textContent = 'ESO Niveau: ' + character.level;
  }
  
  // Mise à jour des statistiques de la carte
  const stats = character.attributs;
  document.querySelectorAll('.personnage-card .stat .valeur').forEach((el, i) => {
    const keys = ['santé', 'magie', 'stamina'];
    if (keys[i]) {
      el.textContent = stats[keys[i]] || 0;
    }
  });
  
  // Mise à jour du thème par défaut (Orc)
  document.querySelector('.rpg-theme-select').value = 'orc';
  applyTheme('orc');
}

// === ENCYCLOPÉDIE INTERACTIVE ===

function loadEncyclopedia() {
  fetch('data/es_encyclopedia.json')
    .then(response => response.json())
    .then(data => {
      displayEncyclopedia(data.encyclopedia);
    })
    .catch(error => console.error('Erreur chargement encyclopédie:', error));
}

function displayEncyclopedia(encyclopedia) {
  const content = document.getElementById('encyclopedia-content');
  const filter = document.getElementById('encyclopedia-filter');
  
  if (!content || !filter) return;
  
  let currentCategory = 'tout';
  
  filter.addEventListener('change', function () {
    currentCategory = this.value;
    renderEncyclopediaCategory(encyclopedia, currentCategory);
  });
  
  // Render initial
  renderEncyclopediaCategory(encyclopedia, currentCategory);
}

function renderEncyclopediaCategory(encyclopedia, category) {
  const content = document.getElementById('encyclopedia-content');
  if (!content) return;
  
  content.innerHTML = '';
  
  if (category === 'tout') {
    const categories = Object.keys(encyclopedia);
    categories.forEach(catKey => {
      const section = encyclopedia[catKey];
      const div = document.createElement('div');
      div.className = 'encyclopedia-section';
      div.innerHTML = `<h3>${section.title}</h3>`;
      div.innerHTML += `<p>${section.content.substring(0, 500)}...</p><a href="#" class="read-more">Lire la suite</a>`;
      content.appendChild(div);
    });
  } else if (encyclopedia[category]) {
    const section = encyclopedia[category];
    const div = document.createElement('div');
    div.className = 'encyclopedia-section';
    div.innerHTML = `<h3>${section.title}</h3>`;
    div.innerHTML += `<p>${section.content}</p>`;
    content.appendChild(div);
  }
}

// Progression des lectures "lire la suite"
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('read-more')) {
    e.preventDefault();
    const content = e.target.previousElementSibling;
    if (content.style.display === 'none') {
      content.style.display = 'block';
      e.target.textContent = 'Lire moins';
    } else {
      content.style.display = 'none';
      e.target.textContent = 'Lire la suite';
    }
  }
});

// === SYSTÈME KIFF XP ===

function loadKiffXP() {
  fetch('data/kiff_xp_system.json')
    .then(response => response.json())
    .then(data => {
      displayKiffSystem(data.kiff_xp_system);
      initKiffEventListeners(data.kiff_xp_system);
    })
    .catch(error => console.error('Erreur chargement Kiff XP:', error));
}

function displayKiffSystem(system) {
  // Initialiser les jauges
  initKiffGauges(system.quatre_jauges_principales);
  
  // Afficher les 12 voies
  displayKiffVoies(system.chemins);
  
  // Mettre à jour les statistiques
  updateKiffStats(system.quatre_jauges_principales);
}

function initKiffGauges(jauges) {
  const gaugeLabels = [
    { id: 'rpg-xp-global-bar', text: 'rpg-xp-global-value', label: 'Kiff Global' },
    { id: 'rpg-xp-solo-bar', text: 'rpg-xp-solo-value', label: 'Kiff Solo' },
    { id: 'rpg-xp-social-bar', text: 'rpg-xp-social-value', label: 'Kiff Sociableur' },
    { id: 'rpg-xp-loisirs-bar', text: 'rpg-xp-loisirs-value', label: 'Kiff Loisirs' }
  ];
  
  gaugeLabels.forEach((gauge, index) => {
    const bar = document.getElementById(gauge.id);
    const valueSpan = document.getElementById(gauge.text);
    if (bar && valueSpan) {
      bar.style.width = '0%';
      valueSpan.textContent = '0';
    }
  });
}

function displayKiffVoies(chemins) {
  const grid = document.querySelector('.kiff-voies-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  Object.entries(chemins).forEach(([key, voie]) => {
    const card = document.createElement('div');
    card.className = 'loisir-card';
    card.innerHTML = `
      <h3>${voie.nom}</h3>
      <p>${voie.description}</p>
      <div class="progression">
        <div class="barre-progression" style="width: 0%;"></div>
        <span class="pourcentage">0%</span>
      </div>
      <p>Niveau: <span class="kiff-chemin-niveau">1</span>/100</p>
    `;
    grid.appendChild(card);
  });
}

function updateKiffStats(jauges) {
  const stats = document.querySelectorAll('.kiff-stat');
  if (!stats.length) return;
  
  jauges.forEach((gauge, index) => {
    if (stats[index]) {
      stats[index].textContent = jauges[index].statistiques ? 
        gauge.statistiques.niveau_actuel : 0;
    }
  }
  );
}

// Setup checklist événements
function setupRPChecklist() {
  const checkboxes = document.querySelectorAll('.rp-objectif');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', function() {
      const palier = this.dataset.palier;
      const objectif = this.dataset.objectif;
      console.log(`Palier ${palier}, Objectif: ${objectif}, ${this.checked ? 'coché' : 'décoché'}`);
    });
  });
  
  //Checkboxes de la checklist XP
  const xpCheckboxes = document.querySelectorAll('.rp-checklist-item');
  xpCheckboxes.forEach(cb => {
    cb.addEventListener('change', function() {
      const index = this.dataset.index;
      console.log(`Checklist XP index: ${index}, ${this.checked ? 'coché' : 'décoché'}`);
    });
  });
}

// Exporter les données de sauvegarde
window.exportDonneesKiff = function() {
  const saveData = {
    kiffGlobal: document.getElementById('rpg-xp-global-value')?.textContent || '0',
    kiffSolo: document.getElementById('rpg-xp-solo-value')?.textContent || '0',
    kiffSocial: document.getElementById('rpg-xp-social-value')?.textContent || '0',
    kiffLoisirs: document.getElementById('rpg-xp-loisirs-value')?.textContent || '0',
    personnage: 'Saïvedge Usalem',
    chapitreActuel: 1,
    niveauActuel: 1
  };
  
  const blob = new Blob([JSON.stringify(saveData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'saivedge-usalem-save.json';
  a.click();
  URL.revokeObjectURL(url);
};

window.importDonneesKiff = function(event) {
  const fichier = event.target.files[0];
  if (!fichier) return;
  
  const lecteur = new FileReader();
  lecteur.onload = function (e) {
    try {
      const donnees = JSON.parse(e.target.result);
      if (donnees.kiffGlobal) {
        document.getElementById('rpg-xp-global-value').textContent = donnees.kiffGlobal;
        document.getElementById('rpg-xp-global-bar').style.width = 
          (parseInt(donnees.kiffGlobal) / 100) * 100 + '%';
      }
      alert('Données importées avec succès !');
    } catch (err) {
      alert('Erreur lors de l\'importation');
    }
  };
  lecteur.readAsText(fichier);
};

// Navigation intelligente sans rechargement complet
const NavigationIntelligente = {
  historique: [],
  positionCourante: 0,
  
  seDeplacer: function(nouvellePosition) {
    this.historique.push(this.positionCourante);
    this.positionCourante = nouvellePosition;
    const sections = document.querySelectorAll('.royal-panel');
    sections.forEach((section, index) => {
      if (index === nouvellePosition) section.style.display = 'block';
      else section.style.display = 'none';
    });
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) breadcrumb.textContent = 'Page ' + (nouvellePosition + 1);
  },
  
  retour: function() {
    if (this.historique.length > 0) {
      const anciennePosition = this.historique.pop();
      this.seDeplacer(anciennePosition);
    }
  }
};

document.addEventListener('DOMContentLoaded', function() {
  NavigationIntelligente.seDeplacer(0);
});

// Moteur de recherche transversal
const MoteurRecherche = {
  index: {
    articles: [],
    quetes: [],
    objets: [],
    competences: []
  },
  
  chargerIndex: function(data) {
    if (data.encyclopedia) {
      Object.keys(data.encyclopedia).forEach(catKey => {
        const section = data.encyclopedia[catKey];
        if (section.sections) {
          section.sections.forEach(sec => {
            if (sec.title) this.index.articles.push({ titre: sec.titre, categorie: catKey });
          });
        }
      });
    }
  },
  
  rechercher: function(motCle, filtres) {
    const resultats = [];
    const lowerMot = motCle.toLowerCase();
    
    this.index.articles.forEach(article => {
      if (article.titre.toLowerCase().includes(lowerMot)) {
        resultats.push(article);
      }
    });
    
    return resultats;
  }
};

// Charger lindex au DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  fetch('data/es_encyclopedia.json')
    .then(response => response.json())
    .then(data => {
      MoteurRecherche.chargerIndex(data);
    });
});

// Prévention double comptage Kiff XP
function attribuerKiffXp(voie, quantité) {
  const key = 'kiff:' + voie + ':' + Date.now();
  if (window.localStorage.getItem(key)) return false;
  EventManager.updateState({ kiffXp: { ...EventManager.state.kiffXp, [voie]: (EventManager.state.kiffXp[voie] || 0) + quantité } });
  window.localStorage.setItem(key, '1');
  setTimeout(() => window.localStorage.removeItem(key), 86400000);
  return true;
}
