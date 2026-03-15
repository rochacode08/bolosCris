function showError(input, message) {
  const formGroup = input.closest(".form-group");
  if (!formGroup) return;

  let errorElement = formGroup.querySelector(".error-message");

  if (!errorElement) {
    errorElement = document.createElement("span");
    errorElement.className = "error-message";
    input.parentNode.insertBefore(errorElement, input.nextSibling);
  }

  errorElement.textContent = message;
  input.classList.add("erro");
}

function clearError(input) {
  const formGroup = input.closest(".form-group");
  if (!formGroup) return;

  const errorElement = formGroup.querySelector(".error-message");
  if (errorElement) {
    errorElement.remove();
  }

  input.classList.remove("erro");
}

function validateForm() {
  let isValid = true;

  // Remove erros antigos
  document.querySelectorAll(".error-message").forEach(el => el.remove());
  document.querySelectorAll("input.erro").forEach(el => el.classList.remove("erro"));

  const email = document.getElementById('email');
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showError(email, 'Por favor, insira um e-mail válido.');
    isValid = false;
  }

  const senha = document.getElementById('senha');
  if (!senha.value.trim()) {
    showError(senha, 'Por favor, insira sua senha.');
    isValid = false;
  }

  return isValid;
}

function addInputValidationListeners() {
  const inputs = document.querySelectorAll('input[type="email"], input[type="password"], input[type="text"]');
  
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      clearError(this); 
    });
  });
}

function initForm() {
  const form = document.querySelector('.login-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validar o formulário no lado do cliente
    if (validateForm()) {
      // Suporte a dados antigos: se só existir bolosCris_user, migra para bolosCris_users
      const legacyStoredUser = localStorage.getItem('bolosCris_user');
      const storedUsersRaw = localStorage.getItem('bolosCris_users');
      if (!storedUsersRaw && legacyStoredUser) {
        try {
          const legacyUser = JSON.parse(legacyStoredUser);
          if (legacyUser && legacyUser.email) {
            const legacyUsers = {};
            legacyUsers[legacyUser.email.trim().toLowerCase()] = legacyUser;
            localStorage.setItem('bolosCris_users', JSON.stringify(legacyUsers));
          }
        } catch (e) {
          // Se não for JSON válido, ignora.
        }
      }

      const storedUsers = JSON.parse(localStorage.getItem('bolosCris_users') || '{}');
      const emailInput = document.getElementById('email').value.trim().toLowerCase();
      const passwordInput = document.getElementById('senha').value.trim();

      const userData = storedUsers[emailInput];
      if (!userData) {
        const email = document.getElementById('email');
        showError(email, 'Nenhum usuário encontrado com esse e-mail. Faça seu cadastro primeiro.');
        return;
      }

      if (passwordInput !== userData.password) {
        const senha = document.getElementById('senha');
        showError(senha, 'E-mail ou senha incorretos.');
        return;
      }

      // Simula login: marca como logado, salva usuário atual e redireciona
      localStorage.setItem('bolosCris_logged_in', 'true');
      localStorage.setItem('bolosCris_user', JSON.stringify(userData));
      window.location.href = 'bem-vindo.html';
    }
  });
}

function togglePasswordVisibility() {
  const togglePasswordElements = document.querySelectorAll(".toggle-password");

  togglePasswordElements.forEach(toggleIcon => {
    toggleIcon.addEventListener("click", function() {
      const targetId = this.dataset.target;
      const passwordInput = document.getElementById(targetId);

      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.src = "../assets/icons/open-eye.svg";
        this.alt = "Esconder Senha";
      } else {
        passwordInput.type = "password";
        this.src = "../assets/icons/closed-eye.svg";
        this.alt = "Mostrar Senha";
      }
    });

    // Adiciona suporte para navegação por teclado
    toggleIcon.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  addInputValidationListeners();
  togglePasswordVisibility();
  initForm();
});