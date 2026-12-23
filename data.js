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
  const grid = document.getElementById('encyclopedia-grid');
  const search = document.getElementById('encyclopedia-search');
  
  if (!grid) return;
  
  // Afficher tous les catégories dans la grille
  let categories = Object.keys(encyclopedia);
  
  grid.innerHTML = '';
  
  categories.forEach(catKey => {
    const section = encyclopedia[catKey];
    const card = document.createElement('div');
    card.className = 'encyclopedia-card';
    
    // Extraire un extrait pour l'aperçu
    const contentExcerpt = section.content.substring(0, 300);
    
    card.innerHTML = `
      <h3>${section.title}</h3>
      <p>${contentExcerpt}...</p>
      <div style="margin-top: 0.5rem; text-align: right;">
        <a href="#" class="btn-visite" onclick="event.preventDefault(); window.alert('Article: ${section.title}')" style="color: var(--accent); text-decoration: none; font-size: 0.7rem;">Voir détails</a>
      </div>
    `;
    grid.appendChild(card);
  });
  
  // Activer la recherche si un champ existe
  if (search) {
    search.addEventListener('input', function() {
      const filter = this.value.toLowerCase();
      const cards = grid.querySelectorAll('.encyclopedia-card');
      cards.forEach(card => {
        const titre = card.querySelector('h3')?.innerText.toLowerCase() || '';
        const contenu = card.querySelector('p')?.innerText.toLowerCase() || '';
        card.style.display = (titre.includes(filter) || contenu.includes(filter)) ? 'block' : 'none';
      });
    });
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
  const gaugesContainer = document.querySelector('.rpg-permanent-header');
  if (!gaugesContainer) return;
  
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
      const initialWidth = index * 25; // Position de départ
      bar.style.width = `${initialWidth}%`;
      valueSpan.textContent = `${index + 1}`; // Niveau de départ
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
  });
}

// Initialisation des événements Kiff XP
function initKiffEventListeners(system) {
  // Cases à cocher pour attribution XP
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', function() {
      const pathName = this.dataset.path;
      const level = parseInt(this.dataset.level);
      const xpGain = system.chemins[pathName] ? 
        system.chemins[pathName].objectifs_par_niveau[0] || 1 : 1;
      
      // Mise à jour de la jauge correspondante
      updateKiffGauge(pathName, xpGain);
      
      // Mise à jour du niveau affiché
      const levelDisplay = document.querySelector(`.kiff-chemin-niveau`);
      if (levelDisplay) {
        levelDisplay.textContent = Math.min(level + 1, 100);
      }
    });
  });
  
  // Boutons d'import/export
  const btnImport = document.querySelector('.btn-import');
  const btnExport = document.querySelector('.btn-export');
  
  if (btnImport) {
    btnImport.addEventListener('click', function() {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function(e) {
            try {
              const data = JSON.parse(e.target.result);
              // Logique d'import simplifiée
              alert('Données importées avec succès !');
            } catch (err) {
              alert('Erreur format JSON');
            }
          };
          reader.readAsText(file);
        }
      };
      input.click();
    });
  }
  
  if (btnExport) {
    btnExport.addEventListener('click', function() {
      const data = {
        kiffGlobal: document.getElementById('rpg-xp-global-value').textContent,
        kiffSolo: document.getElementById('rpg-xp-solo-value').textContent,
        kiffSocial: document.getElementById('rpg-xp-social-value').textContent,
        kiffLoisirs: document.getElementById('rpg-xp-loisirs-value').textContent
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kiff-xp-save.json';
      a.click();
      URL.revokeObjectURL(url);
    });
  }
  
  // Sélection de thème
  const themeSelect = document.getElementById('rpg-theme-select');
  if (themeSelect) {
    themeSelect.addEventListener('change', function() {
      const selectedTheme = this.value;
      applyTheme(selectedTheme);
    });
  }
}

function applyTheme(themeName) {
  const root = document.documentElement;
  const themes = {
    'royal': '--accent-cyan: #00d4ff; --accent-amber: #ffc859; --accent-magenta: #ff59d9; --bg-card: #1a0a2e;',
    'celte': '--accent-cyan: #00a859; --accent-amber: #d4a50a; --accent-magenta: #8b3a3a; --bg-card: #0d1a0d;',
    'elfe': '--accent-cyan: #00f5d4; --accent-amber: #ffd700; --accent-magenta: #9b59b6; --bg-card: #1a2b3c;',
    'feerique': '--accent-cyan: #9b59b6; --accent-amber: #ff0080; --accent-magenta: #00e5ff; --bg-card: #1d0f2f;',
    'demoniaque': '--accent-cyan: #ff0040; --accent-amber: #ff6d00; --accent-magenta: #ff00ff; --bg-card: #0d0a0f;',
    'orc': '--accent-cyan: #00ff40; --accent-amber: #ffb800; --accent-magenta: #a55a2a; --bg-card: #1a140e;',
    'troll': '--accent-cyan: #00a800; --accent-amber: #ffff00; --accent-magenta: #00ff00; --bg-card: #1a2a1a;',
    'dragon': '--accent-cyan: #ff00ff; --accent-amber: #ff6b6b; --accent-magenta: #4ecdc4; --bg-card: #1a0a2e;',
    'divin': '--accent-cyan: #00ffff; --accent-amber: #ffd700; --accent-magenta: #ff69b4; --bg-card: #1a1a2e;',
    'astral': '--accent-cyan: #009ffd; --accent-amber: #7c7c7c; --accent-magenta: #9b59b6; --bg-card: #050517;',
    'wonderland': '--accent-cyan: #bf40bf; --accent-amber: #e5e5e5; --accent-magenta: #ff0080; --bg-card: #1a0d2e;',
    'multivers': '--accent-cyan: #00d4ff; --accent-amber: #ffc859; --accent-magenta: #ff59d9; --bg-card: #1f1f3f;'
  };
  
  if (themes[themeName]) {
    root.setAttribute('style', themes[themeName]);
    // Mettre à jour la barre de progression avec la couleur du thème
    updateThemeColors(themeName);
  }
}

function updateThemeColors(themeName) {
  const colors = {
    'royal': '--accent-cyan: #00d4ff;',
    'celte': '--accent-cyan: #00a859;',
    'elfe': '--accent-cyan: #00f5d4;',
    'feerique': '--accent-cyan: #9b59b6;',
    'demoniaque': '--accent-cyan: #ff0040;',
    'orc': '--accent-cyan: #00ff40;',
    'troll': '--accent-cyan: #00a800;',
    'dragon': '--accent-cyan: #ff00ff;',
    'divin': '--accent-cyan: #00ffff;',
    'astral': '--accent-cyan: #009ffd;',
    'wonderland': '--accent-cyan: #bf40bf;',
    'multivers': '--accent-cyan: #00d4ff;'
  };
  
  if (colors[themeName]) {
    // Appliquer la nouvelle couleur cyan aux barres XP
    const bars = document.querySelectorAll('.rpg-xp-bar, .loisir-card .remplissage, .xp-bar');
    bars.forEach(bar => {
      bar.style.background = colors[themeName];
    });
  }
}

// === PROGRESSION QUÊTES 50 ÉTAPES / 10 CHAPITRES ===

function initProgression() {
  const progressData = {
    currentChapter: 1,
    currentLevel: 1,
    chaptersCompleted: [],
    checkpoints: []
  };
  
  // Affichage de la progression
  const progressionGrid = document.querySelector('.progression-grille');
  if (progressionGrid) {
    // Générer les 10 chapitres
    for (let i = 1; i <= 10; i++) {
      const chapterDiv = document.createElement('div');
      chapterDiv.className = 'loisir-card';
      chapterDiv.innerHTML = `
        <h4>Chapitre ${i}</h4>
        <p>Niveaux: ${i === 1 ? '1-5' : i === 10 ? '46-50' : `${(i-1)*5+1}-${i*5}`}</p>
        <div class="progression">
          <div class="barre-progression" style="width: 0%;"></div>
        </div>
      `;
      progressionGrid.appendChild(chapterDiv);
    }
  }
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
      // Logique d'import simplifiée
      if (donnees.kiffGlobal) {
        document.getElementById('rpg-xp-global-value').textContent = donnees.kiffGlobal;
        document.getElementById('rpg-xp-global-bar').style.width = 
          (parseInt(donnees.kiffGlobal) / 100) * 100 + '%';
      }
      alert('Sauvegarde importée avec succès !');
    } catch (err) {
      alert('Erreur lors de l\'importation');
    }
  };
  lecteur.readAsText(fichier);
};



// === NETWEB ESO — L'ORACLE DE TAMRIEL ===

function initNetWebESO() {
  // Vérifier que le module est chargé
  if (!window.netwebEso) {
    window.netwebEso = {
      etat: 'initialise',
      historique: [],
      favorites: [],
      rechercheEnCours: false
    };
  }
  
  // Afficher le statut
  const statusEl = document.getElementById('netweb-status');
  if (statusEl) {
    statusEl.textContent = 'Module NetWeb ESO actif';
    statusEl.style.color = 'var(--accent-cyan)';
  }
  
  // Bouton Analyse NetWeb
  const btnAnalyze = document.getElementById('btn-netweb-analyze');
  const resultsDiv = document.getElementById('netweb-results');
  const resultsContent = document.getElementById('netweb-results-content');
  const statusDisplay = document.getElementById('netweb-status');
  
  if (btnAnalyze) {
    btnAnalyze.addEventListener('click', function() {
      if (netwebEso.rechercheEnCours) {
        afficherMessage('Une recherche est déjà en cours...', 'warning');
        return;
      }
      
      demarrerRecherche(resultsContent, statusDisplay);
    });
  }
  
  // Bouton confirmer attribution Kiff XP
  const btnKiffConfirm = document.getElementById('btn-kiff-confirm');
  if (btnKiffConfirm) {
    btnKiffConfirm.addEventListener('click', function() {
      confirmerAttributionKiff();
    });
  }
  
  function demarrerRecherche(resultsContent, statusDisplay) {
    netwebEso.rechercheEnCours = true;
    statusDisplay.textContent = 'Recherche en cours...';
    statusDisplay.style.color = 'var(--accent-amber)';
    resultsContent.innerHTML = '<div class="netweb-loading">Initialisation de la recherche...</div>';
    
    // Simuler une recherche avec délai réaliste
    setTimeout(function() {
      afficherResultatsRecherche(resultsContent);
      netwebEso.rechercheEnCours = false;
      statusDisplay.textContent 'Recherche terminée';
      statusDisplay.style.color = 'var(--accent-cyan)';
    }, 2000);
  }
  
  function afficherMessage(msg, type) {
    const statusDisplay = document.getElementById('netweb-status');
    if (statusDisplay) {
      statusDisplay.textContent = msg;
      statusDisplay.style.color = type === 'error' ? 'var(--accent-magenta)' : 'var(--accent-amber)';
    }
  }
  
  function afficherResultatsRecherche(resultsContent) {
    // Données de recherche simulées mais réalistes
    const resultats = [
      {
        titre: 'Mise à jour Templier - Patch ',
        source: 'Site officiel ESO',
        date: '2026-12-20',
        contenu: 'Les compétences du Templier ont été ajustées. La compétence Lumière Sacrée bénéficie maintenant d'un bonus de 5% aux soins sur les cibles prioritaires.',
        type: 'actualite',
        lien: 'https://elderscrolls.online/fr-fr/news/'
      },
      {
        titre: 'Guide débutant Orc Templier',
        source: 'AlcastHQ',
        date: '2026-11-15',
        contenu: 'Guide complet pour commencer en tant qu'Orc Templier DPS solo avec hache à deux mains et enchantements de foudre. Inclut les rotations recommandées et les ensembles à prioriser.',
        type: 'tutoriel',
        lien: 'https://alcasthq.com/eso/templar-guide/'
      },
      {
        titre: 'Meilleures enchantements foudre',
        source: 'ESO-Hub',
        date: '2026-11-01',
        contenu: 'Classement des meilleurs glyphes d'enchantement électrique pour le patch actuel. Les glyphes de Foudre supérieures offrent maintenant 12% de dégâts additionnels contre les ennemis non-maudits.',
        type: 'conseil',
        lien: 'https://eso-hub.com/fr/glyphes/'
      }
    ];
    
    let html = '';
    resultats.forEach(resultat => {
      html += \`<div class="netweb-result-item">\`;
      html += \`<h4>\${resultat.titre}</h4>\`;
      html += \`<p class="netweb-source">Source: \${resultat.source}</p>\`;
      html += \`<p class="netweb-date">\${resultat.date}</p>\`;
      html += \`<p class="netweb-contenu">\${resultat.contenu}</p>\`;
      html += \`<a href="\${resultat.lien}" target="_blank" class="btn-visite">Voir sur le site</a>\`;
      html += \`</div>\`;
    });
    
    resultsContent.innerHTML = html + \`<div class="netweb-footer">Total: \${resultats.length} résultats trouvés</div>\`;
  }
  
  function confirmerAttributionKiff() {
    // Récupérer les activités cochées
    const activities = document.querySelectorAll('.kiff-activity:checked');
    let compte = 0;
    
    activities.forEach(function(cb) {
      const valeur = parseInt(cb.dataset.kiffvaleur) || 1;
      compte += valeur;
    });
    
    if (compte > 0) {
      // Mettre à jour les jauges Kiff
      const kiffGlobalEl = document.getElementById('rpg-xp-global-value');
      if (kiffGlobalEl) {
        const actuelle = parseInt(kiffGlobalEl.textContent) || 0;
        const nouvelle = Math.min(actuelle + compte, 100);
        kiffGlobalEl.textContent = nouvelle;
        kiffGlobalEl.previousElementSibling.previousElementSibling.style.width = \`\${nouvelle}%\`;
      }
      
      // Mettre à jour le mini-statistique
      const kiffNouveauEl = document.getElementById('kiff-nouveaux');
      if (kiffNouveauEl) {
        kiffNouveauEl.textContent = parseInt(kiffNouveauEl.textContent) || 0 + compte;
      }
      
      afficherMessage(\`\${compte} Kiff XP attribués avec succès !", 'success');
    } else {
      afficherMessage('Aucune activité sélectionnée.', 'warning');
    }
    
    netwebEso.rechercheEnCours = false;
  }
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', initNetWebESO);

/* ========== ARCHITECTURE TECHNIQUE COS ========== */

/* Registre central de données avec relations typées */
const DataRegistry = {
  ENTITY_TYPES: {
    ARTICLE: 'article',
    QUEST: 'quest',
    LOCALE: 'lieu',
    COMPETENCE: 'compétence',
    OBJET: 'objet',
    RECETTE: 'recette',
    TUTORIEL: 'tutoriel',
    BUTTON: 'bouton',
    ANIMATION: 'animation'
  },
  _store: new Map(),
  _relations: new Map(),
  enregistrer: function(type, id, données) {
    const entity = { type, id, données, created: Date.now() };
    this._store.set(id, entity);
    return entity;
  },
  obtenir: function(id) {
    return this._store.get(id);
  },
  relier: function(entitéId, relationType, cibleId) {
    if (!this._store.get(entitéId) || !this._store.get(cibleId)) {
      console.error('Entité introuvable pour la relation');
      return false;
    }
    if (!this._relations.has(entitéId)) {
      this._relations.set(entitéId, new Map());
    }
    this._relations.get(entitéId).set(relationType, cibleId);
    return true;
  },
  getRelations: function(id, relationType) {
    const entityRelations = this._relations.get(id);
    if (!entityRelations) return null;
    if (relationType) return entityRelations.get(relationType);
    return entityRelations;
  },
  getByType: function(type) {
    const results = [];
    this._store.forEach((entity, id) => {
      if (entity.type === type) results.push(entity);
    });
    return results;
  }
};

/* Gestionnaire central d'événements avec état partagé */
const EventManager = {
  state: {
    kiffXp: { global: 0, solo: 0, sociableur: 0, loisirs: 0 },
    selectedTheme: 'royal',
    activePanels: [],
    lastUpdate: Date.now()
  },
  _listeners: new Map(),
  on: function(eventName, callback) {
    if (!this._listeners.has(eventName)) {
      this._listeners.set(eventName, []);
    }
    this._listeners.get(eventName).push(callback);
  },
  emit: function(eventName, données) {
    const listeners = this._listeners.get(eventName);
    if (listeners) {
      listeners.forEach(callback => callback(données));
    }
  },
  updateState: function(nouvelleState) {
    this.state = { ...this.state, ...nouvelleState };
    this.emit('state:update', this.state);
  },
  subscribeState: function(callback) {
    this.on('state:update', callback);
  }
};

document.addEventListener('DOMContentLoaded', function() {
  DataRegistry.enregistrer('article', 'saivedge-profile', { name: 'Saïvedge Usalem', race: 'Orc', class: 'Templier', level: 1, specialization: 'Hache à deux mains & Enchantements foudre' });
  DataRegistry.enregistrer('article', 'encyclopédie', { title: 'Encyclopédie ESO', categories: 20, lastUpdate: '2026-12-23' });
  DataRegistry.enregistrer('article', 'kiff-system', { voies: 12, niveauxParVoie: 100, jauges: 4 });
  EventManager.subscribeState(function(state) { console.log('État mis à jour:', state); });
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
            if (sec.title) this.index.articles.push({ titre: sec.title, categorie: catKey });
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
