// ===== MODAL DETAIL BUKU =====
function openBookModal(bookId) {
  openModal('modal-' + bookId, '');
}

// ===== MODAL =====
function openModal(id, title) {
  const el = document.getElementById(id);
  const t = document.getElementById(id + '-title');
  if (t) t.textContent = title;
  el.classList.add('show');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', function (e) {
    if (e.target === m) m.classList.remove('show');
  });
});

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== AKUN DROPDOWN =====
function toggleAccountMenu(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('account-dropdown');
  if (!dropdown) return;
  dropdown.classList.toggle('show');
}

document.addEventListener('click', function (e) {
  const dropdown = document.getElementById('account-dropdown');
  if (dropdown && !e.target.closest('.account-menu')) {
    dropdown.classList.remove('show');
  }
});

// ===== HAPUS BARIS TABEL =====
function deleteRow(btn) {
  const row = btn.closest('tr');
  if (!row) return;
  if (confirm('Yakin ingin menghapus data ini?')) {
    row.remove();
    showToast('Data berhasil dihapus!');
  }
}

// ===== HIGHLIGHT NAV AKTIF SESUAI HALAMAN SAAT INI =====
document.addEventListener('DOMContentLoaded', function () {
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item[data-page]').forEach(nav => {
    if (nav.getAttribute('data-page') === current) {
      nav.classList.add('active');
    } else {
      nav.classList.remove('active');
    }
  });
});
