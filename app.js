const toast = document.querySelector('#toast');
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
}

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    document.querySelectorAll('.app-card').forEach((card) => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    });
  });
});

document.querySelectorAll('.download-button').forEach((button) => {
  button.addEventListener('click', () => showToast(`${button.dataset.app} v${button.dataset.version} download is ready.`));
});

const dialog = document.querySelector('#app-dialog');
document.querySelectorAll('.details-button').forEach((button) => {
  button.addEventListener('click', () => {
    const name = button.dataset.details;
    document.querySelector('#dialog-content').innerHTML = `<div class="dialog-body"><p class="eyebrow"><i></i> ${name} screenshots</p><h2>Take a closer look.</h2><p>Explore ${name}'s considered interface before you download the APK.</p><div class="dialog-shots"><div></div><div></div><div></div></div></div>`;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

document.querySelector('#more-button').addEventListener('click', () => showToast('More handpicked apps are on their way.'));
document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  showToast('You’re on the list. Thanks for joining us!');
  event.currentTarget.reset();
});
