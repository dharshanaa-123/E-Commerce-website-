// page routing
function showPage(pageId){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el = document.getElementById(pageId);
  if(el) el.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

// search functionality (client-side simple filter)
document.addEventListener('DOMContentLoaded', ()=> {
  const searchBar = document.getElementById('searchBar');
  const searchBtn = document.getElementById('searchBtn');
  const productGrid = document.getElementById('productGrid');

  function filterProducts() {
    const q = searchBar.value.trim().toLowerCase();
    if(!productGrid) return;
    const cards = productGrid.querySelectorAll('.product-card');
    let any = false;
    cards.forEach(card=>{
      const title = card.dataset.title.toLowerCase();
      if(q === '' || title.includes(q)){
        card.style.display = 'block';
        any = true;
      } else {
        card.style.display = 'none';
      }
    });
    if(!any && q !== ''){
      // optional: show hint when no results
      // (simple alert avoided; keep UI clean)
    }
    showPage('products');
  }

  searchBtn.addEventListener('click', filterProducts);
  searchBar.addEventListener('keydown', (e)=> { if(e.key === 'Enter'){ e.preventDefault(); filterProducts(); } });

  // contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Thanks — your message has been received. We will reply to your email soon.');
      contactForm.reset();
    });
  }

  // login form
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Welcome back — logged in (demo).');
      loginForm.reset();
      showPage('home');
    });
  }

  // wishlist "Save" buttons behavior (demo that moves card visually)
  document.querySelectorAll('.add-wishlist').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const card = e.target.closest('.product-card');
      if(!card) return;
      card.animate([{ transform:'scale(1)'},{ transform:'scale(0.96)'},{ transform:'scale(1)' }], { duration:300 });
      btn.textContent = 'Saved';
      btn.disabled = true;
      // (Add actual wishlist persistence if needed)
    });
  });
});
