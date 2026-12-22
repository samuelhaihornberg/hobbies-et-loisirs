// ========================================
// Hobbies & Loisirs — Vanilla JS
// Aucune dépendance externe bloquante
// Sauvegarde automatique dans localStorage
// ========================================

(function () {
  // Configuration
  const STORAGE_KEY = 'hobbies-et-loisirs-v1';
  const ELEMENTS = {};

  // Initialisation au chargement
  document.addEventListener('DOMContentLoaded', function () {
    // Collecter les éléments interactifs
    ELEMENTS.checkboxes = document.querySelectorAll('.check-item');
    ELEMENTS.presetSelect = document.getElementById('perso-select');
    ELEMENTS.progressionCompteur = document.getElementById('progression-compteur');
    ELEMENTS.checklistItems = document.querySelectorAll('.checklist .check-item + .task-name');

    // Charger la sauvegarde existante
    loadState();

    // Mise à jour compteur progression
    updateProgression();

    // Événements checkboxes (sauvegarde à chaque changement)
    ELEMENTS.checkboxes.forEach(function (cb) {
      cb.addEventListener('change', function () {
        saveState();
        updateProgression();
      });
    });

    // Événement selecteur personnage
    if (ELEMENTS.presetSelect) {
      ELEMENTS.presetSelect.addEventListener('change', function () {
        // Simulation changement de preset
        const selected = this.value;
        document.querySelectorAll('.rp-card').forEach(function (card) {
          card.style.display = 'none';
        });
        document.querySelector(`.rp-card[data-persona="${selected}")`).style.display = 'block';
        saveState();
      });
    }

    // Événements boutons divers
    const editBtns = document.querySelectorAll('.btn-edit');
    editBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const card = this.parentElement;
        // Bascule éditable
        const fields = card.querySelectorAll('.rp-fields .field');
        fields.forEach(function (field) {
          const original = field.innerHTML;
          field.innerHTML = '<input type="text" value="' + (field.textContent || field.innerText) + '">';
        });
      });
    });

    // Sauvegarde manuelle via bouton
    const btnReset = document.querySelector('.btn-reset');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        if (confirm('Voulez-vous vraiment réinitialiser toute la progression ?')) {
          clearState();
          updateProgression();
        }
      });
    }
  });

  // === Méthodes de stockage ===

  function saveState() {
    const state = {};

    // Sauvegarder statut checkboxes
    ELEMENTS.checkboxes.forEach(function (cb) {
      state[cb.dataset.task] = cb.checked;
    });

    // Sauvegarder sélection personnage
    if (ELEMENTS.presetSelect) {
      state.personaSelect = ELEMENTS.presetSelect.value;
    }

    // Sauvegarder progression
    const checkedCount = document.querySelectorAll('.checklist .check-item:checked').length;
    state.progression = checkedCount;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    const state = JSON.parse(saved);

    // Restaurer checkboxes
    if (state.checkboxes) {
      ELEMENTS.checkboxes.forEach(function (cb) {
        if (state.checkboxes[cb.dataset.task] !== undefined) {
          cb.checked = state.checkboxes[cb.dataset.task];
        }
      });
    }

    // Restaurer sélection personnage
    if (state.personaSelect && ELEMENTS.presetSelect) {
      ELEMENTS.presetSelect.value = state.personaSelect;
      // Trigger change
      ELEMENTS.presetSelect.dispatchEvent(new Event('change'));
    }

    // Mettre à jour texte perso
    if (state.personaSelect) {
      document.querySelectorAll('.rp-card').forEach(function (card) {
        card.style.display = 'none';
      });
      const selectedCard = document.querySelector(`.rp-card[data-persona="${state.personaSelect}")`);
      if (selectedCard) {
        selectedCard.style.display = 'block';
      }
    }
  }

  function clearState() {
    localStorage.removeItem(STORAGE_KEY);
    // Réinitialiser tous les checkboxes
    ELEMENTS.checkboxes.forEach(function (cb) {
      cb.checked = false;
    });
    if (ELEMENTS.presetSelect) {
      ELEMENTS.presetSelect.value = 'saï-ussalem';
    }
  }

  function updateProgression() {
    if (!ELEMENTS.progressionCompteur) return;

    const total = ELEMENTS.checkboxes.length;
    const checked = document.querySelectorAll('.checklist .check-item:checked').length;
    const percentage = Math.round((checked / total) * 100);

    ELEMENTS.progressionCompteur.textContent = `${checked}/${total}`;
    ELEMENTS.progressionCompteur.style.color = checked === total ? var(--accent-cyan) : var(--fg-muted);
  }
})();