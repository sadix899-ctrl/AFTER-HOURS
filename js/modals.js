import { el } from './util.js';

let modalOpen = false;

export function isModalOpen() {
  return modalOpen;
}

export function closeModal() {
  modalOpen = false;
  if (typeof document === 'undefined') return;
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
    overlay.replaceChildren();
    overlay.onclick = null;
  }
}

export function openModal(title, bodyEl) {
  if (typeof document === 'undefined') return;
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  modalOpen = true;
  overlay.classList.remove('hidden');
  overlay.replaceChildren();

  const card = el('div', { class: 'modal-card' }, [
    el('div', { class: 'modal-head' }, [
      el('h3', { text: title }),
      el('button', { class: 'btn-icon', type: 'button', 'aria-label': 'Close modal', text: '✕', onClick: closeModal })
    ]),
    el('div', { class: 'modal-body' }, [bodyEl])
  ]);

  card.addEventListener('click', (e) => e.stopPropagation());
  overlay.onclick = closeModal;
  overlay.appendChild(card);
}
