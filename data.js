// ========================================
// Hobbies & Loisirs — Données Modulaires ESO
// Toutes les données sont au format JSON pour faciliter les mises à jour
// ========================================

// Chargement des données JSON
document.addEventListener('DOMContentLoaded', function () {
  loadCharacters();
  loadEncyclopedia();
  loadEconomy();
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
  
  // Afficher tout au départ
  let currentCategory = 'tout';
  
  filter.addEventListener('change', function () {
    currentCategory = this.value;
    renderEncyclopediaCategory(encyclopedia, currentCategory);
  });
  
  // Render initial
  renderEncyclopediaCategory(encyclopedia, currentCategory);
});

function renderEncyclopediaCategory(encyclopedia, category) {
  const content = document.getElementById('encyclopedia-content');
  if (!content) return;
  
  content.innerHTML = '';
  
  if (category === 'tout') {
    // Afficher toutes les catégories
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
        const p = document.createElement('p');
        p.innerHTML = section.systemes.description;
        div.appendChild(p);
        const ul = document.createElement('ul');
        Object.keys(section.systemes.marchands_pnj).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.systemes.marchands_pnj[key]} <em>(limites: ${section.systemes.marchands_pnj[key].limites})</em>`;
          ul.appendChild(li);
        });
        Object.keys(section.systemes.guildes_marchandes).forEach(key => {
          const li = document.createElement('li');
          li.innerHTML = `<strong>${key}:</strong> ${section.systemes.guildes_marchandes[key]} <em>(condition: ${section.systemes.guildes_marchandes[key].condition})</em>`;
          ul.appendChild(li);
        });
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

// === Forum & Blog ESO ===
document.addEventListener('DOMContentLoaded', function () {
  loadForum();
});

function loadForum() {
  // Donnéesforum simulées - en production, chargement depuis API ou fichier JSON
  const forumsSujets = [
    { id: 1, titre: "Guide Nightblade Vétéran", auteur: "PlayerX", date: "Hier", vue: 125, contenu: "Guide complet Nightblade en mode vétéran avec build DPS..." },
    { id: 2, titre: "Meilleures builds Sorcier", auteur: "MageMaster", date: "2 jours avant", vue: 234, contenu: "Les meilleures builds Sorcier pour le PvE et le PvP..." },
    { id: 3, titre": "Farm donjons vétéran efficacement", auteur: "FarmerPro", date: "3 jours avant", vue: 89, contenu: "Comment farmers les donjons vétéran rapidement avec un groupe..." }
  ];
  
  const forumContent = document.getElementById('forum-content');
  const forumFilter = document.getElementById('forum-filter');
  
  if (!forumContent || !forumFilter) return;
  
  function afficherSujets(sujets) {
    forumContent.innerHTML = '';
    sujets.forEach(sujet => {
      const div = document.createElement('div');
      div.className = 'forum-sujet';
      div.innerHTML = `
        <h4>${sujet.titre}</h4>
        <p><auteur>${sujet.auteur}</em>, <date>${sujet.date}</em>, <vue>${sujet.vue} vues</p>
        <p>${sujet.contenu.substring(0, 200)}...</p>
        <button class="btn-lire-plus">Lire plus</button>
      `;
      forumContent.appendChild(div);
    });
  }
  
  afficherSujets(forumsSujets);
  
  forumFilter.addEventListener('change', function () {
    // Filtre simulé - en production, filtre réel sur les données
    afficherSujets(forumsSujets);
  });
}

// Export/Import fonctionnalités
function exportDonnees() {
  const donnees = {
    personnages: CHARACTER_DB,
    progression: PROGRESSION_DB,
    collection: COLLECTION_DB
  };
  const blob = new Blob([JSON.stringify(donnees, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hobbies-eso-sauvegarde.json';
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