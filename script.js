// // small interactivity: menu toggle, slider auto, smooth scroll, year
// document.addEventListener('DOMContentLoaded', function(){
//   // year
//   document.getElementById('year').textContent = new Date().getFullYear();

//   // menu toggle
//   const menuBtn = document.getElementById('menuBtn');
//   const nav = document.getElementById('mainNav');
//   menuBtn.addEventListener('click', () => nav.classList.toggle('show'));

//   // smooth scroll for nav links
//   document.querySelectorAll('.main-nav a, .cta[href^="#"]').forEach(a=>{
//     a.addEventListener('click', function(e){
//       const href = this.getAttribute('href');
//       if (href && href.startsWith('#')) {
//         e.preventDefault();
//         const el = document.querySelector(href);
//         if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
//         nav.classList.remove('show'); // close mobile nav
//       }
//     });
//   });
//   var typed = new Typed(' .multiple-text', {
//             String: [ 'Gamer', 'Little Web Designer', 'IS Student'],
//             typeSpeed: 80,
//             backSpeed: 80,
//             backDelay: 1200,
//             startDelay: 300,
//             loop: true,
//             smartBackpace: true
//         });

//   // slider
//   const slides = Array.from(document.querySelectorAll('.slide'));
//   let idx = 0;
//   setInterval(()=> {
//     slides[idx].classList.remove('active');
//     idx = (idx + 1) % slides.length;
//     slides[idx].classList.add('active');
//   }, 3000);

//   // fake send message (for demo)
//   const send = document.getElementById('sendBtn');
//   if (send){
//     send.addEventListener('click', ()=>{
//       send.textContent = 'Sent ✓';
//       send.disabled = true;
//       setTimeout(()=>{ send.textContent='Send Message'; send.disabled=false }, 2000);
//     });
//   }
// });
