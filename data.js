// ========================================
// Hobbies & Loisirs — Données Modulaires ESO
// Toutes les données sont au format JSON pour faciliter les mises à jour
// ========================================

// Chargement des données JSON
document.addEventListener('DOMContentLoaded', function () {
  loadCharacters();
  loadEncyclopedia();
  loadEconomy();
  loadRPLeveling();
  loadCommonHobbies();
});

// === Données des Personnages (JSON Modulaire) ===
function loadCharacters() {
  fetch('data/characters.json')
    .then(response => response.json())
    .then(data => {
      displayCharacters(data.characters);
    })
    .catch(error => console.error('Erreur chargement personnages:', error));
}

// Affichage des cartes de personnages
function displayCharacters(characters) {
  const container = document.querySelector('.intro-blocs');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.values(characters).forEach(char => {
    const bloc = document.createElement('div');
    bloc.className = 'intro-bloc';
    bloc.innerHTML = `
      <h3>${char.name}</h3>
      <p>${char.race} | ${char.class} | ${char.difficulty}</p>
      <p>${char.focus}</p>
    `;
    container.appendChild(bloc);
  });
}

// === Encyclopédie ESO (JSON Modulaire) ===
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
  if (!content) return;
  
  const filter = document.getElementById('encyclopedia-filter');
  if (!filter) return;
  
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
      section.sections.forEach(sec => {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${sec.title}:</strong> ${sec.content}`;
        div.appendChild(p);
      });
      content.appendChild(div);
    });
  } else if (encyclopedia[category]) {
    const section = encyclopedia[category];
    const div = document.createElement('div');
    div.className = 'encyclopedia-section';
    div.innerHTML = `<h3>${section.title}</h3>`;
    section.sections.forEach(sec => {
      const p = document.createElement('p');
      p.innerHTML = `<strong>${sec.title}:</strong> ${sec.content}`;
      div.appendChild(p);
    });
    content.appendChild(div);
  }
}

// === Économie ESO (JSON Modulaire) ===
function loadEconomy() {
  fetch('data/economy.json')
    .then(response => response.json())
    .then(data => {
      displayEconomy(data.economy);
    })
    .catch(error => console.error('Erreur chargement économie:', error));
}

function displayEconomy(economy) {
  const content = document.getElementById('economie-content');
  if (!content) return;
  
  const filter = document.getElementById('economy-filter');
  if (!filter) return;
  
  let currentCategory = 'tout';
  
  filter.addEventListener('change', function () {
    currentCategory = this.value;
    renderEconomyCategory(economy, currentCategory);
  });
  
  // Render initial
  renderEconomyCategory(economy, currentCategory);
}

function renderEconomyCategory(economy, category) {
  const content = document.getElementById('economie-content');
  if (!content) return;
  
  content.innerHTML = '';
  
  if (category === 'tout') {
    const categories = Object.keys(economy);
    categories.forEach(catKey => {
      const section = economy[catKey];
      const div = document.createElement('div');
      div.className = 'economy-section';
      div.innerHTML = `<h3>${section.title}</h3>`;
      if (section.general) {
        const p = document.createElement('p');
        p.innerHTML = `<strong>Monnaie:</strong> ${section.general.currency} - ${section.general.description}`;
        div.appendChild(p);
      }
      if (section.quest_rewards) {
        const h4 = document.createElement('h4');
        h4.textContent = section.quest_rewards.title;
        div.appendChild(h4);
        const p = document.createElement('p');
        p.innerHTML = section.quest_rewards.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        Object.keys(section.quest_rewards.quest_types).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.quest_rewards.quest_types[key].description} (XP: ${section.quest_rewards.quest_types[key].xp_range}, Or: ${section.quest_rewards.quest_types[key].or_range})`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      if (section.items) {
        const h4 = document.createElement('h4');
        h4.textContent = section.items.title;
        div.appendChild(h4);
        const ul = document.createElement('ul');
        Object.keys(section.items.rarity).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.items.rarity[key].description}<br>Valeur vendeur: ${section.items.rarity[key].vendor_value}, <em>Conseil:</em> ${section.items.rarity[key].keep_or_sell}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      if (section.craft) {
        const h4 = document.createElement('h4');
        h4.textContent = section.craft.title;
        div.appendChild(h4);
        const ul = document.createElement('ul');
        Object.keys(section.craft.metiers).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.craft.metiers[key].description}<br>Rentabilité: ${section.craft.metiers[key].rentabilité}, Meilleures ventes: ${section.craft.metiers[key].meilleures_ventes}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      if (section.farm) {
        const h4 = document.createElement('h4');
        h4.textContent = section.farm.title;
        div.appendChild(h4);
        const ul = document.createElement('ul');
        Object.keys(section.farm.zones).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.farm.zones[key].description}<br>Zones recommandées: ${section.farm.zones[key].zones_recommandées}<br>Temps moyen: ${section.farm.zones[key].temps_moyen}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      if (section.systemes) {
        const h4 = document.createElement('h4');
        h4.textContent = section.systemes.title;
        div.appendChild(h4);
        if (section.systemes.marchands_pnj) {
          const p = document.createElement('p');
          p.innerHTML = section.systemes.marchands_pnj.description;
          div.appendChild(p);
          const ul = document.createElement('ul');
          Object.keys(section.systemes.marchands_pnj).forEach(key => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${key}:</strong> ${section.systemes.marchands_pnj[key]} <em>(limites: ${section.systemes.marchands_pnj[key].limites})</em>`;
            ul.appendChild(li);
          });
          div.appendChild(ul);
        }
        if (section.systemes.guildes_marchandes) {
          const p = document.createElement('p');
          p.innerHTML = section.systemes.guildes_marchandes.description;
          div.appendChild(p);
          const ul = document.createElement('ul');
          Object.keys(section.systemes.guildes_marchandes).forEach(key => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${key}:</strong> ${section.systemes.guildes_marchandes[key]} <em>(condition: ${section.systemes.guildes_marchandes[key].condition})</em>`;
            ul.appendChild(li);
          });
          div.appendChild(ul);
        }
        const h5 = document.createElement('h5');
        h5.textContent = "Système équivalent hôtel des ventes";
        div.appendChild(h5);
        const p = document.createElement('p');
        p.innerHTML = section.systemes.hôtel_des_ventes.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        const li = document.createElement('li');
        li.innerHTML = section.systemes.hôtel_des_ventes.note;
        ul.appendChild(li);
        div.appendChild(ul);
      }
      if (section.prix_estimés) {
        const h4 = document.createElement('h4');
        h4.textContent = section.prix_estimés.title;
        div.appendChild(h4);
        const p = document.createElement('p');
        p.innerHTML = section.prix_estimés.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        Object.keys(section.prix_estimés.exemples).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.prix_estimés.exemples[key]}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
        const p = document.createElement('p');
        p.innerHTML = `Source: ${section.prix_estimés.source}<br>Dernière mise à jour: ${section.prix_estimés.dernière_maj}<br>Serveurs: ${section.prix_estimés.serveurs_mentionnés}`;
        div.appendChild(p);
      }
      if (section.restrictions) {
        const h4 = document.createElement('h4');
        h4.textContent = section.restrictions.title;
        div.appendChild(h4);
        const ul = document.createElement('ul');
        Object.keys(section.restrictions).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.restrictions[key].description}<br>Exemples: ${section.restrictions[key].exemples}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
    });
  } else if (economy[category]) {
    const section = economy[category];
    const div = document.createElement('div');
    div.className = 'economy-section';
    div.innerHTML = `<h3>${section.title}</h3>`;
    if (section.general) {
      const p = document.createElement('p');
      p.innerHTML = `<strong>Monnaie:</strong> ${section.general.currency} - ${section.general.description}`;
      div.appendChild(p);
    }
    if (section.quest_rewards) {
      const h4 = document.createElement('h4');
      h4.textContent = section.quest_rewards.title;
      div.appendChild(h4);
      const p = document.createElement('p');
      p.innerHTML = section.quest_rewards.description;
      div.appendChild(p);
      if (section.quest_rewards.quest_types) {
        const ul = document.createElement('ul');
        Object.keys(section.quest_rewards.quest_types).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.quest_rewards.quest_types[key].description} (XP: ${section.quest_rewards.quest_types[key].xp_range}, Or: ${section.quest_rewards.quest_types[key].or_range})`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
    }
    if (section.items) {
      const h4 = document.createElement('h4');
      h4.textContent = section.items.title;
      div.appendChild(h4);
      if (section.items.rarity) {
        const ul = document.createElement('ul');
        Object.keys(section.items.rarity).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.items.rarity[key].description}<br>Valeur vendeur: ${section.items.rarity[key].vendor_value}, <em>Conseil:</em> ${section.items.rarity[key].keep_or_sell}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
    }
    if (section.craft) {
      const h4 = document.createElement('h4');
      h4.textContent = section.craft.title;
      div.appendChild(h4);
      if (section.craft.metiers) {
        const ul = document.createElement('ul');
        Object.keys(section.craft.metiers).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.craft.metiers[key].description}<br>Rentabilité: ${section.craft.metiers[key].rentabilité}, Meilleures ventes: ${section.craft.metiers[key].meilleures_ventes}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
    }
    if (section.farm) {
      const h4 = document.createElement('h4');
      h4.textContent = section.farm.title;
      div.appendChild(h4);
      if (section.farm.zones) {
        const ul = document.createElement('ul');
        Object.keys(section.farm.zones).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.farm.zones[key].description}<br>Zones recommandées: ${section.farm.zones[key].zones_recommandées}<br>Temps moyen: ${section.farm.zones[key].temps_moyen}`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
    }
    if (section.systemes) {
      const h4 = document.createElement('h4');
      h4.textContent = section.systemes.title;
      div.appendChild(h4);
      if (section.systemes.marchands_pnj) {
        const p = document.createElement('p');
        p.innerHTML = section.systemes.marchands_pnj.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        Object.keys(section.systemes.marchands_pnj).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.systemes.marchands_pnj[key]} <em>(limites: ${section.systemes.marchands_pnj[key].limites})</em>`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      if (section.systemes.guildes_marchandes) {
        const p = document.createElement('p');
        p.innerHTML = section.systemes.guildes_marchandes.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        Object.keys(section.systemes.guildes_marchandes).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.systemes.guildes_marchandes[key]} <em>(condition: ${section.systemes.guildes_marchandes[key].condition})</em>`;
          ul.appendChild(li);
        });
        div.appendChild(ul);
      }
      const h5 = document.createElement('h5');
      h5.textContent = "Système équivalent hôtel des ventes";
      div.appendChild(h5);
      const p = document.createElement('p');
      p.innerHTML = section.systemes.hôtel_des_ventes.description;
      div.appendChild(p);
      const ul = document.createElement('ul');
      const li = document.createElement('li');
      li.innerHTML = section.systemes.hôtel_des_ventes.note;
      ul.appendChild(li);
      div.appendChild(ul);
    }
    if (section.prix_estimés) {
      const h4 = document.createElement('h4');
      h4.textContent = section.prix_estimés.title;
      div.appendChild(h4);
      const p = document.createElement('p');
      p.innerHTML = section.prix_estimés.description;
      div.appendChild(p);
      const ul = document.createElement('ul');
      Object.keys(section.prix_estimés.exemples).forEach(key => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${key}:</strong> ${section.prix_estimés.exemples[key]}`;
        ul.appendChild(li);
      });
      div.appendChild(ul);
      const p = document.createElement('p');
      p.innerHTML = `Source: ${section.prix_estimés.source}<br>Dernière mise à jour: ${section.prix_estimés.dernière_maj}<br>Serveurs: ${section.prix_estimés.serveurs_mentionnés}`;
      div.appendChild(p);
    }
    if (section.restrictions) {
      const h4 = document.createElement('h4');
      h4.textContent = section.restrictions.title;
      div.appendChild(h4);
      const ul = document.createElement('ul');
      Object.keys(section.restrictions).forEach(key => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${key}:</strong> ${section.restrictions[key].description}<br>Exemples: ${section.restrictions[key].exemples}`;
        ul.appendChild(li);
      });
      div.appendChild(ul);
    }
  }
}

// === Système de Leveling Roleplay ===
function loadRPLeveling() {
  fetch('data/rp_leveling.json')
    .then(response => response.json())
    .then(data => {
      displayRPLeveling(data.rp_leveling);
    })
    .catch(error => console.error('Erreur chargement RP Leveling:', error));
}

function displayRPLeveling(rpLeveling) {
  // Initialiser le système XP Roleplay
  initRPLevelingSystem(rpLeveling);
  
  // Afficher les arbres de progression par personnage
  displayRPCharacters(rpLeveling);
}

// Initialiser le système XP Roleplay
function initRPLevelingSystem(rpLeveling) {
  const general = rpLeveling.general;
  
  // Stocker les données dans localStorage
  const storageKey = 'rpg_leveling_system';
  const storedData = localStorage.getItem(storageKey);
  let systemData = storedData ? JSON.parse(storedData) : {
    xp: 0,
    niveau: 1,
    palier: "apprenti",
    medaille: "Apprenti",
    objectifs: [],
    checkpoints: [],
    grades: general.xp_base_par_niveau,
    gradesNames: general.joueur,
    objectifsParPalier: general.objectifs_par_palier
  };
  
  // Si des données existent, les merged avec les nouvelles
  if (storedData) {
    // Fusionner les progrès existants
    if (storedData.xp !== undefined) systemData.xp = storedData.xp;
    if (storedData.niveau !== undefined) systemData.niveau = storedData.niveau;
    if (storedData.palier !== undefined) systemData.palier = storedData.palier;
    if (storedData.medaille !== undefined) systemData.medaille = storedData.medaille;
    if (storedData.checkpoints !== undefined) systemData.checkpoints = storedData.checkpoints;
  }
  
  // Sauvegarder
  localStorage.setItem(storageKey, JSON.stringify(systemData));
  
  // Mettre à jour l'interface
  updateRPLevelingUI(systemData);
  
  // Retourner le système pour utilisation
  window.rpLevelingSystem = systemData;
  return systemData;
}

// Afficher les arbres de progression par personnage
function displayRPCharacters(rpLeveling) {
  const container = document.querySelector('.rp-zone');
  if (!container) return;
  
  container.innerHTML = '';
  
  // Pour chaque personnage, afficher les paliers
  const personnages = {
    'saï-usalem': rpLeveling.personnages['saï-usalem'],
    'saïvage-samintox': rpLeveling.personnages['saïvage-samintox'],
    'usalem-leherault': rpLeveling.personnages['usalem-leherault']
  };
  
  Object.values(personnages).forEach(personnage => {
    const personnageDiv = document.createElement('div');
    personnageDiv.className = 'rp-personnage';
    personnageDiv.innerHTML = `
      <h3>${personnage.name} <small>${personnage.race} ${personnage.class}</small></h3>
      <p class="rp-focus">Focus: ${personnage.rp_focus}</p>
      ${personnage.paliers.map(palier => `
        <div class="rp-palier">
          <h4>Palier ${palier.palier}: ${palier.titre}</h4>
          <p>Niveaux: ${palier.niveaux}</p>
          <ul>
            ${palier.objectifs.map(obj => `<li><input type="checkbox" class="rp-objectif" data-palier="${palier.palier}" data-objectif="${obj}">${obj}</li>`).join('')}
          </ul>
          <div class="rp-recompenses">
            <strong>XP Roleplay:</strong> ${palier.xp_roleplay}<br>
            <strong>XP Officiel ESO:</strong> ${palier.xp_officiel_eso}<br>
            <strong>Récompenses:</strong> ${palier.recompenses.xp} XP, ${palier.recompenses.or} Or
          </div>
        </div>
      `).join('')}
    `;
    container.appendChild(personnageDiv);
  });
  
  // Ajouter les écouteurs d'événements pour les checkboxes
  setupRPChecklist();
}

// Mettre à jour l'interface XP Roleplay
function updateRPLevelingUI(systemData) {
  const xpBar = document.querySelector('.xp-bar');
  const xpText = document.querySelector('.xp-text');
  const grade = document.querySelector('.grade');
  const medaille = document.querySelector('.medaille');
  const objectifs = document.querySelector('.xp-objectifs');
  const checklist = document.querySelector('.xp-checklist');
  
  if (!xpBar || !xpText || !grade || !medaille || !objectifs || !checklist) return;
  
  // Calculer le pourcentage de progression
  const progression = (systemData.xp / 100) * 100;
  xpBar.style.width = `${progression}%`;
  xpText.textContent = `XP: ${systemData.xp} / 100`;
  
  // Déterminer le grade et la médaille
  const gradeName = systemData.palier || "apprenti";
  const medalName = systemData.medaille || "Apprenti";
  grade.textContent = `Grade: ${gradeName}`;
  medaille.textContent = `Médaille: ${medalName}`;
  
  // Afficher les objectifs
  objectifs.innerHTML = `<strong>Objectif: ${systemData.objectifs.length} / ${5} objets</strong>`;
  
  // Vider et afficher la checklist
  checklist.innerHTML = '';
  systemData.objectifs.forEach((objectif, index) => {
    const div = document.createElement('div');
    div.innerHTML = `<input type="checkbox" class="rp-checklist-item" data-index="${index}" ${systemData.objectifs.includes(index) ? 'checked' : ''} data-objectif="${objectif}">${objectif}`;
    checklist.appendChild(div);
  });
}

// Setup checklist événements
function setupRPChecklist() {
  const checkboxes = document.querySelectorAll('.rp-objectif');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', function() {
      // Mettre à jour le système XP
      const palier = this.dataset.palier;
      const objectif = this.dataset.objectif;
      
      // Dans une implémentation complète, ceci mettrait à jour
      // le système XP global et sauvegarderait dans localStorage
      console.log(`Palier ${palier}, Objectif: ${objectif}, ${this.checked ? 'coché' : 'décoché'}`);
    });
  });
  
  //Checkboxes de la checklist XP
  const xpCheckboxes = document.querySelectorAll('.rp-checklist-item');
  xpCheckboxes.forEach(cb => {
    cb.addEventListener('change', function() {
      // Mettre à jour le système XP
      const index = this.dataset.index;
      console.log(`Checklist XP index: ${index}, ${this.checked ? 'coché' : 'décoché'}`);
    });
  });
}

// Charger les loisirs communs
function loadCommonHobbies() {
  const hobbies = [
    { name: "Sociableur", progress: 0 },
    { name: "Pêcheur", progress: 0 },
    { name: "Cuisinier", progress: 0 },
    { name: "Récolteur", progress: 0 },
    { name: "Alchimiste", progress: 0 },
    { name: "Enchanteur", progress: 0 }
  ];
  
  // Sauvegarder dans localStorage
  localStorage.setItem('common_hobbies', JSON.stringify(hobbies));
  
  // Afficher les progressions
  displayCommonHobbies(hobbies);
}

// Afficher les loisirs communs
function displayCommonHobbies(hobbies) {
  const container = document.querySelector('.loisirs-grid');
  if (!container) return;
  
  container.innerHTML = '';
  
  hobbies.forEach(hobby => {
    const card = document.createElement('div');
    card.className = 'loisir-card';
    card.innerHTML = `
      <h3>${hobby.name}</h3>
      <p>Progression: 0%</p>
      <div class="progression">
        <div class="barre-progression">
          <div class="remplissage" style="width: 0%;"></div>
        </div>
        <span class="pourcentage">0%</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// Exporter les données de sauvegarde
function exportDonnees() {
  const donnees = {
    rpLeveling: window.rpLevelingSystem,
    commonHobbies: JSON.parse(localStorage.getItem('common_hobbies') || '[]')
  };
  const blob = new Blob([JSON.stringify(donnees, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hobbies-eso-rp-sauvegarde.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importDonnees(event) {
  const fichier = event.target.files[0];
  if (!fichier) return;
  
  const lecteur = new FileReader();
  lecteur.onload = function (e) {
    const donnees = JSON.parse(e.target.result);
    // Logique d'import - à adapter selon la structure
    alert('Données importées avec succès !');
  };
  lecteur.readAsText(fichier);
}

// Exporter au chargement global
window.exportDonnees = exportDonnees;
window.importDonnees = importDonnees;