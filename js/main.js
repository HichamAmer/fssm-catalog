/* ═══════════════════════════════════════════════════════════
   FSSM University Catalog — main.js
   Author: FSSM Web Team
   ═══════════════════════════════════════════════════════════ */

/**
 * setFilter — Filter cards by department code.
 * Called when a tab button is clicked.
 *
 * @param {string} filiere  - Department code ('all' | 'smp' | 'smc' | 'sma' | 'smi' | 'svi' | 'stu')
 * @param {HTMLElement} btn - The clicked tab button element
 */
function setFilter(filiere, btn) {
  // Update active tab state
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Clear the search input
  document.getElementById('searchInput').value = '';

  // Show/hide cards and count visible ones
  let visible = 0;
  document.querySelectorAll('.card').forEach(card => {
    const show = (filiere === 'all' || card.dataset.filiere === filiere);
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  // Update the counter label
  updateCount(visible);
}

/**
 * filterCards — Live search across all card text content.
 * Called on every keystroke in the search input.
 */
function filterCards() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();

  // Deactivate all tab buttons when searching
  if (q) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  } else {
    // If search is cleared, re-activate the "All" tab
    const allBtn = document.querySelector('.tab-btn');
    if (allBtn) allBtn.classList.add('active');
  }

  let visible = 0;
  document.querySelectorAll('.card').forEach(card => {
    const show = !q || card.textContent.toLowerCase().includes(q);
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  updateCount(visible, !!q);
}

/**
 * updateCount — Updates the visible card count label.
 *
 * @param {number}  count    - Number of visible cards
 * @param {boolean} isSearch - Whether a search is active (changes wording)
 */
function updateCount(count, isSearch = false) {
  const el = document.getElementById('cardCount');
  if (!el) return;

  const noun    = count > 1 ? 'filières' : 'filière';
  const verb    = isSearch ? 'trouvée' : 'disponible';
  const suffix  = count > 1 ? 's' : '';

  el.textContent = `${count} ${noun} ${verb}${suffix}`;
}
