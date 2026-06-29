
await fetch('../navbar.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('navbar-placeholder').innerHTML = html;
  });


function makeTitleClickable() {
  const logo = document.getElementById('logo');
  logo.addEventListener('click', () => {
    window.location.href = 'index.html'; // replace with whatever you want to happen
  });
}

makeTitleClickable();