function formatPhoneInput() {
  const phoneInput = document.getElementById('telefone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '').substring(0, 11);

    if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{5})(\d{0,4})$/, '($1) $2-$3');
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else {
      value = value.replace(/^(\d*)/, '($1');
    }

    e.target.value = value;
  });
}

function validatePhoneInput() {
  const phoneInput = document.getElementById('telefone');
  if (!phoneInput) return;

  phoneInput.addEventListener('keypress', function (e) {
    if (!/\d/.test(e.key)) e.preventDefault();
  });
}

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

function validateDateOfBirth(input) {
  const dateValue = input.value;
  if (!dateValue) return true;

  const birthDate = new Date(dateValue);
  const today = new Date();
  const minDate = new Date('1900-01-01');

  if (birthDate > today) {
    showError(input, 'A data de nascimento não pode ser no futuro.');
    return false;
  }

  if (birthDate < minDate) {
    showError(input, 'A data de nascimento não pode ser anterior a 1900.');
    return false;
  }

  return true;
}

function validateForm() {
  let isValid = true;

  // Remove erros antigos
  document.querySelectorAll(".error-message").forEach(el => el.remove());
  document.querySelectorAll("input.erro").forEach(el => el.classList.remove("erro"));

  const nome = document.getElementById('nome');
  if (!nome.value.trim()) {
    showError(nome, 'Por favor, insira seu nome.');
    isValid = false;
  }

  const nascimento = document.getElementById("nascimento");
  if (!nascimento.value.trim()) {
    showError(nascimento, "Por favor, selecione sua data de nascimento.");
    isValid = false;
  } else if (!validateDateOfBirth(nascimento)) {
    isValid = false;
  }

  const telefone = document.getElementById('telefone');
  if (!telefone.value.trim()) {
    showError(telefone, 'Por favor, insira seu telefone.');
    isValid = false;
  }

  const email = document.getElementById('email');
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showError(email, 'Por favor, insira um e-mail válido.');
    isValid = false;
  }

  const senha = document.getElementById('senha');
  if (!senha.value.trim() || senha.value.length < 6) {
    showError(senha, 'A senha deve ter pelo menos 6 caracteres.');
    isValid = false;
  }

  const confirmarSenha = document.getElementById('confirmar-senha');
  if (confirmarSenha.value !== senha.value) {
    showError(confirmarSenha, 'As senhas não coincidem.');
    isValid = false;
  }

  return isValid;
}

function addInputValidationListeners() {
  const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], input[type="tel"], input[type="date"]');
  
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      clearError(this); 
    });
  });
}

function initForm() {
  const form = document.querySelector('.signup-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validar o formulário no lado do cliente
    if (validateForm()) {
      const userData = {
        nome: document.getElementById('nome').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefone: document.getElementById('telefone').value.trim(),
        nascimento: document.getElementById('nascimento').value.trim(),
        password: document.getElementById('senha').value.trim(),
      };

      // Simulação de cadastro (sem backend): salva localmente em um conjunto de usuários
      const storedUsers = JSON.parse(localStorage.getItem('bolosCris_users') || '{}');
      const emailKey = userData.email.toLowerCase();

      if (storedUsers[emailKey]) {
        const emailField = document.getElementById('email');
        showError(emailField, 'Já existe uma conta cadastrada com esse e-mail.');
        return;
      }

      storedUsers[emailKey] = userData;
      localStorage.setItem('bolosCris_users', JSON.stringify(storedUsers));
      localStorage.setItem('bolosCris_user', JSON.stringify(userData));

      alert('Cadastro simulado com sucesso! Agora faça login.');

      form.reset();
      window.location.href = 'login.html';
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
  });
}

document.addEventListener("DOMContentLoaded", () => {
  formatPhoneInput();
  validatePhoneInput();
  addInputValidationListeners();
  togglePasswordVisibility();
  initForm();
});