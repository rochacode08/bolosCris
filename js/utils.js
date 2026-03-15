/**
 * utils.js — Utilitários compartilhados de formulário
 * Inclua este script ANTES de cadastro.js, login.js e esqueci-senha.js
 *
 * Exemplo de uso no HTML:
 *   <script src="../js/utils.js"></script>
 *   <script src="../js/login.js"></script>
 */

function showError(input, message) {
  const formGroup = input.closest('.form-group');
  if (!formGroup) return;

  let errorEl = formGroup.querySelector('.error-message');

  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'error-message';
    input.parentNode.insertBefore(errorEl, input.nextSibling);
  }

  errorEl.textContent = message;
  input.classList.add('erro');
}

function clearError(input) {
  const formGroup = input.closest('.form-group');
  if (!formGroup) return;

  formGroup.querySelector('.error-message')?.remove();
  input.classList.remove('erro');
}

function clearAllErrors(form) {
  form.querySelectorAll('.error-message').forEach(el => el.remove());
  form.querySelectorAll('input.erro').forEach(el => el.classList.remove('erro'));
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function addClearOnInput(form) {
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });
}