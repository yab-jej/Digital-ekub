 function showLang(lang) {
    document.querySelectorAll('.lang-content').forEach(el => el.classList.remove('active'));
    document.getElementById(lang).classList.add('active');
  }