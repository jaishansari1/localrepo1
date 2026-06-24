const typedWords = ['Frontend Developer.', 'UI enthusiast.', 'JavaScript learner.'];
const typedElement = document.getElementById('typed');
let currentWord = 0;
let currentChar = 0;
let isDeleting = false;

const projects = [
  {
    tag: 'E-commerce',
    title: 'Amazon Clone',
    description: 'A polished Amazon-style storefront with responsive product sections and clear call-to-action buttons.'
  },
  {
    tag: 'E-commerce',
    title: 'Flipkart Clone',
    description: 'A modern Flipkart-inspired website layout with strong mobile design and fast browsing flow.'
  },
  {
    tag: 'UI Concept',
    title: 'Portfolio UI',
    description: 'A fresh portfolio interface designed to highlight projects and personal branding with subtle motion.'
  }
];

function typeWriter() {
  const word = typedWords[currentWord];
  const prefix = word.slice(0, currentChar);
  typedElement.textContent = prefix;

  if (!isDeleting && currentChar < word.length) {
    currentChar += 1;
    setTimeout(typeWriter, 100);
  } else if (isDeleting && currentChar > 0) {
    currentChar -= 1;
    setTimeout(typeWriter, 40);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      currentWord = (currentWord + 1) % typedWords.length;
    }
    setTimeout(typeWriter, isDeleting ? 700 : 1800);
  }
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-tag">${project.tag}</div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </article>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  renderProjects();
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach((section, index) => {
    setTimeout(() => {
      section.classList.add('visible');
    }, 220 * index);
  });
});

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById('messageStatus');
  status.textContent = 'Thanks! Your message has been received.';
  form.reset();
}
