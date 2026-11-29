// Fungsi berpindah antar halaman (Page 1 sampai Page 7)
function goToPage(pageId) {
  // Sembunyikan semua section halaman
  const pages = document.querySelectorAll('.page');
  pages.forEach((page) => {
    page.classList.remove('active');
  });

  // Tampilkan halaman target
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Perbarui status tombol aktif di navigasi atas
  const navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === pageId);
  });

  // Gulir otomatis ke bagian atas layar
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event listener untuk tombol navigasi atas & toggle menu
document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      goToPage(btn.dataset.target);
    });
  });

  const toggleCheckbox = document.getElementById('toggle-nav-checkbox');
  const pageNav = document.getElementById('page-nav');

  if (toggleCheckbox && pageNav) {
    toggleCheckbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        pageNav.classList.remove('hidden');
      } else {
        pageNav.classList.add('hidden');
      }
    });
  }
});


