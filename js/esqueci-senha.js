function showError(input, message) {
  const formGroup = input.closest('.form-group');
  if (!formGroup) return;

  let errorElement = formGroup.querySelector('.error-message');

  if (!errorElement) {
    errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    input.parentNode.insertBefore(errorElement, input.nextSibling);
  }

  errorElement.textContent = message;
  input.classList.add('erro');
}

function clearError(input) {
  const formGroup = input.closest('.form-group');
  if (!formGroup) return;

  const errorElement = formGroup.querySelector('.error-message');
  if (errorElement) errorElement.remove();

  input.classList.remove('erro');
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Verifica no localStorage se o e-mail está cadastrado e simula latência de rede
function simulateSendEmail(email) {
  return new Promise((resolve) => {
    const storedUsers = JSON.parse(localStorage.getItem('bolosCris_users') || '{}');
    const userExists  = !!storedUsers[email.toLowerCase()];

    setTimeout(() => {
      resolve({ success: userExists, userExists });
    }, 1500);
  });
}

function showSuccess(email) {
  document.getElementById('step-form').style.display    = 'none';
  document.getElementById('step-success').style.display = 'block';
  document.getElementById('confirmedEmail').textContent  = email;
}

// ── Contador de reenvio (60 s) ──────────────────
let countdownInterval = null;

function startResendCountdown() {
  const resendBtn   = document.getElementById('resendBtn');
  const timerText   = document.getElementById('timerText');
  const countdownEl = document.getElementById('countdown');
  let seconds = 60;

  resendBtn.disabled          = true;
  timerText.style.display     = 'block';
  countdownEl.textContent     = seconds;

  countdownInterval = setInterval(() => {
    seconds--;
    countdownEl.textContent = seconds;

    if (seconds <= 0) {
      clearInterval(countdownInterval);
      resendBtn.disabled      = false;
      timerText.style.display = 'none';
    }
  }, 1000);
}

// ── Botão "Reenviar" ────────────────────────────
function initResendButton(email) {
  const resendBtn = document.getElementById('resendBtn');
  if (!resendBtn) return;

  resendBtn.addEventListener('click', async function () {
    this.disabled   = true;
    this.innerHTML  = '<span class="loading-spinner"></span> REENVIANDO...';

    await simulateSendEmail(email);

    this.innerHTML = 'REENVIAR E-MAIL';
    startResendCountdown();
  });
}

// ── Formulário principal ────────────────────────
function initForm() {
  const form       = document.getElementById('recoveryForm');
  const emailInput = document.getElementById('email');
  const submitBtn  = document.getElementById('submitBtn');
  const btnText    = submitBtn?.querySelector('.btn-text');
  const btnLoading = submitBtn?.querySelector('.btn-loading');

  if (!form) return;

  emailInput.addEventListener('input', () => clearError(emailInput));

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Remove erros anteriores
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('input.erro').forEach(el => el.classList.remove('erro'));

    const emailValue = emailInput.value.trim();

    if (!emailValue || !validateEmail(emailValue)) {
      showError(emailInput, 'Por favor, insira um e-mail válido.');
      return;
    }

    // Estado de carregamento
    submitBtn.disabled       = true;
    btnText.style.display    = 'none';
    btnLoading.style.display = 'inline-flex';

    const { userExists } = await simulateSendEmail(emailValue);

    // Restaura o botão independentemente do resultado
    submitBtn.disabled       = false;
    btnText.style.display    = 'inline';
    btnLoading.style.display = 'none';

    if (!userExists) {
      showError(emailInput, 'Nenhuma conta encontrada com esse e-mail. Verifique ou cadastre-se.');
      return;
    }

    // E-mail existe: exibe tela de sucesso
    showSuccess(emailValue);
    startResendCountdown();
    initResendButton(emailValue);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initForm();
});