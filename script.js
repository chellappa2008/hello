// Small interactions: theme toggle, footer year, simple form handling
document.addEventListener('DOMContentLoaded', ()=>{
  const btn=document.getElementById('theme-toggle');
  if(btn) btn.addEventListener('click', ()=>document.body.classList.toggle('dark'));
  const year=document.getElementById('footer-year');
  if(year) year.textContent=new Date().getFullYear();

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    })
  });

  // Reveal on scroll using IntersectionObserver
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('reveal'); io.unobserve(e.target); }
    });
  },{threshold:0.12});
  document.querySelectorAll('.project-card, section, .hero').forEach(el=>io.observe(el));

  // Contact form fallback (open mail client)
  const form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const data=new FormData(form);
      const name=data.get('name')||'';
      const email=data.get('email')||'';
      const message=data.get('message')||'';
      const emailEl=document.getElementById('email');
      const recipient = emailEl ? emailEl.textContent.trim() : 'you@example.com';
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent('Contact from '+name)}&body=${encodeURIComponent(message+'\n\nFrom: '+name+' <'+email+'>')}`;
      window.location.href = mailto;
    });
  }
});

