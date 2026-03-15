// showComingSoon precisa ser global pois é chamado via onclick no HTML
function showComingSoon() {
  alert('🎂 Esta funcionalidade estará disponível em breve! Continue acompanhando as novidades da Bolos da Cris.');
}

document.addEventListener('DOMContentLoaded', () => {
  const storedUser  = localStorage.getItem('bolosCris_user');
  const loggedIn    = localStorage.getItem('bolosCris_logged_in');

  if (!storedUser || loggedIn !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  const userData        = JSON.parse(storedUser);
  const usernameElement = document.querySelector('.username');

  if (userData && usernameElement) {
    usernameElement.textContent = userData.nome || 'Usuário';
  }

  // ── Saudação por horário ──────────────────
  const hour     = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const welcomeMessage = document.querySelector('.welcome-message');

  if (welcomeMessage) {
    welcomeMessage.innerHTML = `${greeting}! Explore nossos deliciosos bolos e aproveite ofertas exclusivas para membros!`;
  }

  // ── Animação de entrada dos cards ─────────
  document.querySelectorAll('.action-card').forEach((card, index) => {
    card.style.cssText = 'opacity:0; transform:translateY(20px)';

    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity    = '1';
      card.style.transform  = 'translateY(0)';
    }, 300 + index * 100);
  });

  // ── Hover nos stats ───────────────────────
  document.querySelectorAll('.stat-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.transform  = 'scale(1.05)';
      item.style.background = 'rgba(255, 255, 255, 0.1)';
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform  = 'scale(1)';
      item.style.background = 'rgba(255, 255, 255, 0.05)';
    });
  });

  // ── Card "Página Principal" ───────────────
  document.getElementById('homeCard').addEventListener('click', function (e) {
    e.preventDefault();
    this.style.transform = 'scale(0.95)';
    setTimeout(() => { window.location.href = '../index.html'; }, 150);
  });

  // ── Logout ────────────────────────────────
  document.getElementById('logoutBtn').addEventListener('click', () => {
    if (confirm('Tem certeza que deseja sair da sua conta?')) {
      localStorage.removeItem('bolosCris_logged_in');
      window.location.href = 'login.html';
    }
  });

  // ── Foto de perfil ────────────────────────
  const profileIconContainer  = document.getElementById('profileIconContainer');
  const profileImageInput     = document.getElementById('profileImageInput');
  const profileImagePreview   = document.getElementById('profileImagePreview');
  const defaultAvatarSvg      = document.getElementById('defaultAvatarSvg');

  const userKey         = userData?.email?.trim().toLowerCase() || userData?.nome || 'default';
  const profileImageKey = `bolosCris_profile_image_${userKey}`;

  const savedImage = localStorage.getItem(profileImageKey);
  if (savedImage) {
    profileImagePreview.src          = savedImage;
    profileImagePreview.style.display = 'block';
    defaultAvatarSvg.style.display    = 'none';
  }

  profileIconContainer.addEventListener('click', () => profileImageInput.click());

  profileImageInput.addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader  = new FileReader();
    reader.onload = (e) => {
      const base64Image                 = e.target.result;
      profileImagePreview.src           = base64Image;
      profileImagePreview.style.display = 'block';
      defaultAvatarSvg.style.display    = 'none';
      localStorage.setItem(profileImageKey, base64Image);
    };
    reader.readAsDataURL(file);
  });
});