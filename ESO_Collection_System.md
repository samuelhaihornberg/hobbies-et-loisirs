# Système de Collection & Butin ESO
## Gestionnaire d'Objets : Garder / Vendre / Utiliser

# 📋 TABLE DES MATIÈRES

1. [Principe du Système](#1-principe-du-système)
2. [Interface de Gestion Butin](#2-interface-de-gestion-butin)
3. [Types d'Objets et Décisions](#2-types-dobjets-et-décisions)
4. [Barre XP et Progression](#3-barrexp-et-progression)
5. [Tableau des Récompenses](#4-tableau-des-récompenses)
6. [Checklist de Collection](#5-checklist-de-collection)
6. [Intégration hobbies-et-loisirs](#6-intégration-dans-hobbies-et-loisirs)
7. [Exemples Concrets](#7-exemples-concrets)

# 1. PRINCIPE DU SYSTÈME

## Concept de Base

Chaque objet obtenu dans ESO suit un cycle de vie :

```
OBJET TROUVÉ → Interface de Décision → Choix (Garder/Vendre/Utiliser) → RÉSULTAT
```

### Les 3 Actions Possibles :

| Action | Raccourci Clavier | Description |
|--------|-------------------|-------------|
| **📦 Garder** | `K` ou `Clic Droit` | Ajoute à votre collection personnelle |
| **💰 Vendre** | `V` ou `Clic Gauche` | Vends au vendeur le plus proche |
| **⚡ Utiliser** | `U` ou `Double Clic` | Applique l'effet immédiat |

### Philosophie du Système :

- **Pas de suppression permanente** : Les objets "vendus" peuvent être rachetés
- **Historique conservé** : Tout ce que vous avez traversé est tracé
- **Progression visible** : Votre collection grandit au fil du temps
- **Prise de décision** : Force à choisir selon vos besoins actuels

# 2. INTERFACE DE GESTION DE BUTIN

## Structure HTML Recommandée (à ajouter dans index.html) :

```html
<!-- Section Gestion Butin -->
<section id="loot-management" class="card-panel">
  <h2>Gestionnaire de Butin ESO</h2>
  <div class="loot-summary">
    <div class="stat-box">
      <span class="stat-number" id="total-looted">0</span>
      <span class="stat-label">Total butiné</span>
    </div>
    <div class="stat-box">
      <span class="stat-number" id="kept-items">0</span>
      <span class="stat-label">Gardés en collection</span>
    </div>
    <div class="stat-box">
      <span class="stat-number" id="sold-items">0</span>
      <span class="stat-label">Vendus</span>
    </div>
    <div class="stat-box">
      <span class="stat-number" id="used-items">0</span>
      <span class="stat-label">Utilisés</span>
    </div>
  </div>
  
  <!-- Filtres -->
  <div class="loot-filters">
    <select id="loot-filter">
      <option value="all">Tous les objets</option>
      <option value="kept">Ce que j'ai gardé</option>
      <option value="sold">Ce que j'ai vendu</option>
      <option value="used">Ce que j'ai utilisé</option>
    </select>
  </div>
  
  <!-- Liste des objets -->
  <ul class="loot-list" id="loot-list">
    <!-- Objets générés par JS -->
  </ul>
  
  <!-- Statistiques par rareté -->
  <div class="rarity-stats">
    <div class="rarity-box">
      <span class="rarity-name">Blanc</span>
      <span class="rarity-count" id="white-count">0</span>
    </div>
    <div class="rarity-box">
      <span class="rarity-name">Vert</span>
      <span class="rarity-count" id="green-count">0</span>
    </div>
    <div class="rarity-box">
      <span class="rarity-name">Bleu</span>
      <span class="rarity-count" id="blue-count">0</span>
    </div>
    <div class="rarity-box">
      <span class="rarity-name">Or</span>
      <span class="rarity-count" id="gold-count">0</span>
    </div>
    <div class="rarity-box">
      <span class="rarity-name">Légendaire</span>
      <span class="rarity-count" id="legendary-count">0</span>
    </div>
  </div>
</section>
```

## Styles CSS Recommandés :

```css
#loot-management {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-base);
}

.loot-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.stat-box {
  background: var(--bg-hover);
  padding: 1rem;
  border-radius: var(--radius);
  text-align: center;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--accent-cyan);
}

.stat-label {
  color: var(--fg-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  margin-top: 0.25rem;
}

.loot-filters {
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.loot-filters select {
  flex: 1;
  min-width: 180px;
  background: var(--bg-hover);
  border: 1px solid var(--border-base);
  color: var(--fg-primary);
  padding: 0.5rem;
  font-size: 0.8rem;
  border-radius: 4px;
}

.loot-list {
  max-height: 400px;
  overflow-y: auto;
}

.loot-list .loot-item {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-base);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
}

.loot-item:hover {
  background: var(--bg-hover);
}

.loot-item .loot-name {
  color: var(--fg-primary);
  flex: 1;
}

.loot-item .loot-rarity {
  font-weight: bold;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
}

.loot-item .loot-action {
  display: flex;
  gap: 0.5rem;
}

.loot-action button {
  background: none;
  border: 1px solid var(--fg-muted);
  color: var(--fg-primary);
  padding: 0.3rem 0.75rem;
  font-size: 0.65rem;
  cursor: pointer;
  border-radius: 3px;
  transition: var(--transition);
}

.loot-action button:hover {
  border-color: var(--accent-cyan);
  color: var(--accent-cyan);
}

/* Rarity colors */
.loot-item.rarity-white .loot-rarity { background: #aaaaaa; color: #ffffff; }
.loot-item.rarity-green .loot-rarity { background: #44aa44; color: #ffffff; }
.loot-item.rarity-blue .loot-rarity { background: #3377bb; color: #ffffff; }
.loot-item.rarity-gold .loot-rarity { background: #ddaa33; color: #ffffff; }
.loot-item.rarity-legendary .loot-rarity { background: #aa4499; color: #ffffff; }
```

# 3. BARRE XP ET PROGRESSION

## Barre XP Visuelle du Personnage

### HTML à ajouter :

```html
<!-- Barre XP Personnage -->
<div class="xp-progress-bar">
  <div class="xp-fill" style="width: var(--xp-percent)%;" aria-valuenow="{xp-current}" aria-valuemin="0" aria-valuemax="{xp-max}"></div>
  <span class="xp-text">
    {xp-current} XP / {xp-max} XP
    {level-text}
  </span>
</div>
```

### CSS :

```css
.xp-progress-bar {
  width: 100%;
  height: 2rem;
  background: var(--bg-hover);
  border-radius: var(--radius);
  overflow: hidden;
  margin: 1rem 0;
}

.xp-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-cyan), var(--accent-amber));
  width: 0%;
  transition: width 0.3s ease;
}

.xp-text {
  text-align: center;
  padding: 0.5rem 0;
  color: var(--fg-primary);
  font-size: 0.8rem;
}

.xp-text .level {
  color: var(--accent-magenta);
  font-weight: bold;
}
```

### JavaScript de mise à jour :

```javascript
function updateXPBar(agentId) {
  const quests = ESO_QUESTS_DB[agentId] || [];
  const totalXP = quests.reduce((sum, q) => sum + (q.completed ? q.xp : 0), 0);
  const level = calculateLevel(totalXP);
  const xpToNext = calculateXPForLevel(level + 1) - totalXP;
  const xpPercent = Math.min(100, (totalXP / calculateXPForLevel(level + 1)) * 100);
  
  // Mise à jour visuelle
  const xpFill = document.querySelector('.xp-fill');
  const xpText = document.querySelector('.xp-text');
  
  if (xpFill && xpText) {
    xpFill.style.width = `${xpPercent}%`;
    xpFill.setAttribute('aria-valuenow', totalXP);
    xpText.innerHTML = `${totalXP} XP / ${calculateXPForLevel(level + 1)} XP <span class="level">Niveau ${level}</span>`;
  }
}

function calculateLevel(totalXP) {
  // Seuil de niveau simplifié
  const levels = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 11000];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (totalXP >= levels[i]) return i;
  }
  return 0;
}

function calculateXPForLevel(level) {
  const levels = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 11000];
  return levels[level] || 0;
}
```

# 3. TABLEAU DES RÉCOMPENSES

## Système de Butin par Type :

| Type d'Objet | Icone | Action par Défaut | Rareté Commune | XP de Vente |
|--------------|-------|-------------------|----------------|-------------|
| **Motif** | 📄 | Garder (collection) | Blanche/Vert | 50 XP |
| **Matériau** | ⛏️ | Utiliser / Alchimie | Blanche | 100 XP |
| **Équipement** | ⚔️ | Équipement / Transmute | Verte/Blanche | 200-500 XP |
| **Consommable** | 🧪 | Utiliser immédiatement | Blanche | 75 XP |
| **Rune** | 🔵 | Appliquer sur équipement | Blanche | 150 XP |
| **Grimoire** | 📖 | Apprendre compétence | Verte | 300 XP |
| **Monture** | 🐎 | Collectionner | Or/Légendaire | 1,000+ XP |
| **Potion** | 🧪 | Utiliser combat | Blanche | 50 XP |
| **Artefact** | 💎 | Collection / Vault | Légendaire | 5,000+ XP |

## Tableau de Progression de Collection :

| Catégorie | Objectif | Obtenu | Restant | Pourcentage |
|-----------|----------|--------|---------|-------------|
| **Motifs** | 30 motifs | 0 | 30 | 0% |
| **Montures** | 50 montures | 0 | 50 | 0% |
| **Titres** | 20 titres | 0 | 20 | 0% |
| **Réalisations** | 300 réalisations | 0 | 300 | 0% |
| **Ensembles** | 20 ensembles | 0 | 20 | 0% |
| **Maison** | 1 maison | 0 | 1 | 0% |

# 4. CHECKLIST DE COLLECTION (POUR L'INTERFACE)

## Section dans index.html à ajouter :

```html
<!-- Checklist Collection -->
<section id="collection-checklist" class="card-panel">
  <h2>Ma Collection ESO</h2>
  <div class="collection-tabs">
    <button class="tab-btn active" data-tab="weapons">Armes</button>
    <button class="tab-btn" data-tab="armor">Armures</button>
    <button class="tab-btn" data-tab="materials">Matériaux</button>
    <button class="tab-btn" data-tab="mounts">Montures</button>
    <button class="tab-btn" data-tab="achievements">Réalisations</button>
  </div>
  
  <div class="collection-content" id="collection-weapons">
    <h3>Armes Collectées</h3>
    <ul class="collection-list">
      <!-- Items générés -->
    </ul>
    <span class="collection-progress">0/50 armes collectées</span>
  </div>
  
  <!-- Répéter pour les autres catégories -->
  <div class="collection-content" id="collection-armor" style="display:none;">
    <!-- ... -->
  </div>
  <!-- ... -->
</section>
```

## JavaScript de gestion :

```javascript
// Données de collection
const COLLECTION_DB = {
  'Saï usalem': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0
  },
  'Saïvage samintox': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0
  },
  'Usalem leherault': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0
  }
};

// Fonction pour enregistrer une acquisition
function registerAcquisition(agentId, category) {
  if (COLLECTION_DB[agentId] && COLLECTION_DB[agentId][category] !== undefined) {
    COLLECTION_DB[agentId][category]++;
    updateCollectionUI(agentId);
    saveCollectionState();
  }
}

// Fonction pour le choix butin
function processLoot(agentId, lootItem) {
  // Interface de décision
  const action = showLootDecision(lootItem);
  
  switch (action) {
    case 'keep':
      COLLECTION_DB[agentId].kept++;
      // Ajouter à la collection visible
      addToCollectionUI(agentId, lootItem, 'kept');
      break;
      
    case 'sell':
      COLLECTION_DB[agentId].sold++;
      // Ajouter au compte d'or
      addGold(lootItem.value);
      addToCollectionUI(agentId, lootItem, 'sold');
      break;
      
    case 'use':
      COLLECTION_DB[agentId].used++;
      // Appliquer l'effet
      applyItemEffect(lootItem);
      addToCollectionUI(agentId, lootItem, 'used');
      break;
  }
  
  updateUI();
  saveState();
}

// Affichage de la décision
function showLootDecision(lootItem) {
  // Créer une modale ou un overlay
  // Avec 3 boutons : Garder, Vendre, Utiliser
  // Retourner le choix de l'utilisateur
  return window.confirm(`Objet : ${lootItem.name}\n\nQue faire ?\nGarder (K) | Vendre (V) | Utiliser (U)`) 
    ? 'keep' 
    : (window.confirm(`Voulez-vous vendre ${lootItem.name} ?`) ? 'sell' : 'use');
  }
}
```

# 5. INTÉGRATION DANS HOBBY-ET-LOISIRS

## Mise à jour du `script.js` :

Ajouter à la fin du fichier existant :

```javascript
// === Système de Collection ESO ===

// Base de données de collection par personnage
const COLLECTION_DB = {
  'Saï usalem': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0,
    kept: 0,
    sold: 0,
    used: 0
  },
  'Saïvage samintox': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0,
    kept: 0,
    sold: 0,
    used: 0
  },
  'Usalem leherault': {
    weapons: 0,
    armor: 0,
    materials: 0,
    mounts: 0,
    achievements: 0,
    kept: 0,
    sold: 0,
    used: 0
  }
};

// Chargement depuis localStorage
function loadCollectionState() {
  const saved = localStorage.getItem('hobbies-collection');
  if (saved) {
    const parsed = JSON.parse(saved);
    // Fusion avec les données existantes
    Object.assign(COLLECTION_DB, parsed);
  }
}

// Sauvegarde dans localStorage
function saveCollectionState() {
  localStorage.setItem('hobbies-collection', JSON.stringify(COLLECTION_DB));
}

// Enregistrer acquisition butin
function registerLoot(agentId, lootData) {
  const agent = COLLECTION_DB[agentId];
  if (!agent) return;
  
  // Mise à jour des compteurs
  agent.kept += lootData.kept || 0;
  agent.sold += lootData.sold || 0;
  agent.used += lootData.used || 0;
  
  // Mise à jour par catégorie
  if (lootData.category && agent[lootData.category] !== undefined) {
    agent[lootData.category]++;
  }
  
  // Mise à jour UI
  updateCollectionUI(agentId);
  saveState();
}

// Mise à jour de l'interface
function updateCollectionUI(agentId) {
  const agent = COLLECTION_DB[agentId];
  if (!agent) return;
  
  // Mise à jour des compteurs globaux
  document.querySelectorAll('.stat-number').forEach(el => {
    const type = el.dataset.type;
    if (type && agent[type] !== undefined) {
      el.textContent = agent[type];
    }
  });
  
  // Mise à jour de la progression par catégorie
  document.querySelectorAll('.collection-progress').forEach(el => {
    const category = el.dataset.category;
    if (category && agent[category] !== undefined) {
      el.textContent = `${agent[category]}/${getCollectionTarget(category)}`;
    }
  });
}

// Cible de collecte par catégorie
function getCollectionTarget(category) {
  const targets = {
    weapons: 50,
    armor: 40,
    materials: 100,
    mounts: 50,
    achievements: 300
  };
  return targets[category] || 0;
}

// Traitement d'un butin (présente la décision)
function processNewLoot(agentId, lootName, lootValue, lootCategory) {
  const agent = COLLECTION_DB[agentId];
  if (!agent) return;
  
  // Dialogue de décision
  const decision = window.confirm(
    `Obtenu : ${lootName}\nValeur : ${lootValue} XP\n\nQue faire ?\n\n`
    + `Garder (ajoute à votre collection)\n`
    + `ou Vendre (obtient ${Math.round(lootValue * 0.6)} XP)\n`
    + `ou Utiliser (effet immédiat)`
  );
  
  if (decision === true) {
    // Garder par défaut
    agent.kept++;
    agent[lootCategory]++;
    addToCollectionLog(agentId, lootName, 'kept');
  } else {
    // Vendre
    const sellValue = Math.round(lootValue * 0.6);
    agent.sold++;
    agent.kept--; // Enlève du kept si c'était déjà compté
    addGold(sellValue);
    addToCollectionLog(agentId, lootName, 'sold');
  }
  
  // Si l'utilisateur annule ou fuit, c'est "utiliser"
  // (déjà par défaut si non confirmé)
  
  updateCollectionUI(agentId);
  saveState();
}

// Ajout au journal de collection
function addToCollectionLog(agentId, itemName, action) {
  const logKey = `collection-log-${agentId}`;
  const log = localStorage.getItem(logKey) || '[]';
  const logArray = JSON.parse(log);
  logArray.push({ agentId, itemName, action, timestamp: new Date().toISOString() });
  localStorage.setItem(logKey, JSON.stringify(logArray));
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function () {
  loadCollectionState();
  // ... mise à jour UI
});
```

## Ajouts dans `index.html` :

1. Après la checklist existante, ajouter :
```html
<!-- Section Collection -->
<section id="collection-system" class="card-panel">
  <h2>Ma Collection ESO</h2>
  
  <!-- Résumé par personnage -->
  <div class="collection-summary">
    <div class="char-summary" data-persona="Saï usalem">
      <h4>Saï usalem</h4>
      <p>Gardés : <span class="kept-count">0</span></p>
      <p>Vendus : <span class="sold-count">0</span></p>
      <p>Utilisés : <span class="used-count">0</span></p>
      <p>Total XP : <span class="xp-total">0</span></p>
    </div>
    
    <!-- Répéter pour les 2 autres persos -->
  </div>
  
  <!-- Onglets de catégorie -->
  <div class="collection-tabs">
    <button class="tab active" data-category="weapons">Armes</button>
    <button class="tab" data-category="armor">Armures</button>
    <button class="tab" data-category="materials">Matériaux</button>
    <button class="tab" data-category="mounts">Montures</button>
  </div>
  
  <!-- Liste par catégorie -->
  <div class="collection-lists">
    <div class="collection-list" data-category="weapons">
      <h3>Armes (0/50)</h3>
      <ul class="collection-items"></ul>
    </div>
    <!-- Répéter pour les autres catégories -->
  </div>
</section>
```

## Mise à jour du `style.css` :

Ajouter les styles pour :
- `.collection-system`
- `.collection-summary`
- `.char-summary`
- `.collection-tabs`
- `.collection-lists`
- `.collection-list`
- Styles pour les indicateurs kept/sold/used

# 7. EXEMPLES CONCRÈTS

## Scénario 1 : Vous tuez un monstre

```
Résultat : Obtenu "Motif: Écaillage de Dragon"
Valeur : 800 XP

Interface de décision :
[GARDER] [SELLER] [UTILISER]

Si l'utilisateur clique sur "Garder" :
- +1 en catégorie "motifs" pour le personnage
- +0 en sold
- +0 en used
- Message : "Motif ajouté à votre collection !"
- Sauvegarde localStorage

Si l'utilisateur clique sur "Vendre" :
- +1 en vendu
- +80 XP vendue (800 × 0.6)
- +0 en kept
- Message : "Motif vendu pour 80 XP"
- L'or ajouté au solde

Si l'utilisateur clique sur "Utiliser" :
+1 en utilisé
- Message : "Motif appliqué : nouvelle recette de craft débloquée !"
```

## Scénario 2 : Vous terminez une quête

```
Résultat : Quête principale terminée
XP gagnée : 1,500 XP

Interface :
- Barre XP mise à jour
- Compteur de quêtes terminées +1
- Vérification nouveaux seuils de niveau
- Question : "Voulez-vous garder les récompenses ?"
  - Oui : Ajoute aux catégories correspondantes
  - Non : Option de vendre immédiatement
```

# COMMIT & PUSH

Ensuite, je vais :
1. Créer le fichier `ESO_Collection_System.md`
2. Mettre à jour `index.html` avec la section collection
3. Mettre à jour `script.js` avec la logique de décision
4. Mettre à jour `style.css` avec les nouveaux styles
5. Commit avec message descriptif
6. Pusher sur GitHub

L'interface offrira désormais :
- ✅ Checkboxs "Garder / Vendre / Utiliser" pour chaque butin
- ✅ Barre XP visuelle par personnage
- ✅ Tableau de progression de collection
- ✅ Statistiques gardé/vendu/utilisé
- ✅ Sauvegarde dans localStorage
- ✅ Intégration avec les 3 personnages (Saï usalem, Saïvage samintox, Usalem leherault)