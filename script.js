// ===== Year =====
(function(){
  const y = new Date().getFullYear();
  const y1 = document.getElementById('year');
  const y2 = document.getElementById('year2');
  if(y1) y1.textContent = y;
  if(y2) y2.textContent = y;
})();

// ===== Typewriter =====
(function(){
  const words = ['Web Developer','Problem Solver','Open-Source Contributor','Lifelong Learner'];
  const el = document.getElementById('typewriter'); if(!el) return;
  let w=0,c=0,del=false;
  (function type(){
    const word = words[w]; el.textContent = word.substring(0, c);
    if(!del && c < word.length){ c++; }
    else if(del && c>0){ c--; }
    else if(!del && c===word.length){ del=true; setTimeout(type, 850); return; }
    else{ del=false; w=(w+1)%words.length; }
    setTimeout(type, del ? 50 : 90);
  })();
})();

// ===== Filter + Search =====
(function(){
  const filterGroup = document.getElementById('filterGroup');
  const search = document.getElementById('projectSearch');
  const cards = Array.from(document.querySelectorAll('#projectGrid .project'));
  function filterAndSearch(){
    const active = filterGroup?.querySelector('.active')?.getAttribute('data-filter') || 'all';
    const q = (search?.value || '').toLowerCase().trim();
    cards.forEach(card=>{
      const catOk = active === 'all' || card.dataset.category === active;
      const text = (card.innerText + ' ' + (card.dataset.tags || '')).toLowerCase();
      const searchOk = !q || text.includes(q);
      card.style.display = (catOk && searchOk) ? '' : 'none';
    });
  }
  filterGroup?.addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-filter]');
    if(btn){
      filterGroup.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); filterAndSearch();
    }
  });
  search?.addEventListener('input', filterAndSearch);
})();

// ===== Contact form demo =====
(function(){
  const form = document.getElementById('contactForm'); if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){ e.stopPropagation(); }
    else{
      const toast = document.createElement('div');
      toast.className = 'position-fixed top-0 start-50 translate-middle-x mt-4 p-3 rounded-3';
      toast.style.background = 'linear-gradient(135deg, var(--accent), var(--accent-2))';
      toast.style.color = '#07191a';
      toast.style.boxShadow = '0 10px 24px rgba(0,0,0,.25)';
      toast.textContent = 'Thanks! This is a demo — connect Formspree/EmailJS to send.';
      document.body.appendChild(toast);
      setTimeout(()=>toast.remove(), 2600);
      form.reset();
    }
    form.classList.add('was-validated');
  });
})();

// ===== Enable Bootstrap ScrollSpy =====
window.addEventListener('load', () => {
  const dataSpyList = [].slice.call(document.querySelectorAll('[data-bs-spy="scroll"]'))
  dataSpyList.forEach(function (dataSpyEl) {
    bootstrap.ScrollSpy.getInstance(dataSpyEl) || new bootstrap.ScrollSpy(dataSpyEl)
  })
});
