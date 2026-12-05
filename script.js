document.getElementById('year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(
  '.section-head, .about p, .stack-row, .project, .foundation-item, .contact-card, footer'
);

revealItems.forEach(item => item.classList.add('reveal-item'));

if('IntersectionObserver' in window){
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const target = document.getElementById('typedOut');
const intro = "Sunil — BCA student, full-stack & backend developer.\nBuilding: RentEase, a fitness tracker, and AI-agent side projects.";

function typeOut(text, node, speed){
  let i = 0;
  node.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  function step(){
    if(i <= text.length){
      node.textContent = text.slice(0, i);
      node.appendChild(cursor);
      i++;
      setTimeout(step, speed);
    }
  }

  step();
}

typeOut(intro, target, 22);
