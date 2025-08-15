function setActiveNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
  });
}
setActiveNav();

function toast(message){
  const toast = document.createElement('div');
  toast.className = 'position-fixed top-0 start-50 translate-middle-x mt-3 alert alert-success shadow';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(()=> toast.remove(), 2500);
}

document.addEventListener('DOMContentLoaded', () => {
  const span = document.getElementById('yearSpan');
  if (span) span.textContent = new Date().getFullYear();
});

function filterJobs(){
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const type = document.getElementById('typeSelect')?.value || '';
  const level = document.getElementById('levelSelect')?.value || '';
  const location = (document.getElementById('locationInput')?.value || '').toLowerCase().trim();

  document.querySelectorAll('#jobsContainer .job').forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const company = card.dataset.company.toLowerCase();
    const jtype = card.dataset.type;
    const jlevel = card.dataset.level;
    const jloc = card.dataset.location.toLowerCase();

    const matchesQ = !q || title.includes(q) || company.includes(q);
    const matchesType = !type || jtype === type;
    const matchesLevel = !level || jlevel === level;
    const matchesLoc = !location || jloc.includes(location);

    if (matchesQ && matchesType && matchesLevel && matchesLoc){
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Simple demo auth (front-end only)
function handleLogin(e){
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pwd = document.getElementById('loginPassword').value;
  if (email && pwd.length >= 6){
    localStorage.setItem('jobhub_user', JSON.stringify({ email }));
    toast('Logged in!');
    setTimeout(()=> window.location.href='index.html', 700);
  }
}

function handleSignup(e){
  e.preventDefault();
  const email = document.getElementById('signupEmail').value.trim();
  const pwd = document.getElementById('signupPassword').value;
  const cpwd = document.getElementById('confirmPassword').value;
  if (pwd !== cpwd){
    alert('Passwords do not match');
    return;
  }
  if (email && pwd.length >= 6){
    localStorage.setItem('jobhub_user', JSON.stringify({ email }));
    toast('Account created!');
    setTimeout(()=> window.location.href='index.html', 700);
  }
}
