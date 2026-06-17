// Auto-dismiss alerts after 4 seconds
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
      if (alert) {
        alert.classList.remove('show');
        setTimeout(() => alert.remove(), 300);
      }
    });
  }, 4000);
});
