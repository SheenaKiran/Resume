document.getElementById('printResume').addEventListener('click', () => {
  window.print();
});

if (!new URLSearchParams(window.location.search).has('preview')) {
  window.addEventListener('load', () => {
    window.print();
  });
}
