// =================== Helper Functions ===================

function showSection(sectionId) {
  const section = document.getElementById(sectionId) || document.querySelector(`.${sectionId}-grid`)?.closest('.section');
  if (section) {
    section.classList.remove('hidden');
  }
}

// =================== Display Functions ===================

function displayInfos(data) {
  const nameEl = document.querySelector('.name');
  const jobTitleEl = document.querySelector('.job-title');
  const locationEl = document.querySelector('.location');
  const educationEl = document.querySelector('.education');
  const descriptionEl = document.querySelector('.description');
  if (nameEl) {
    nameEl.textContent = data.firstName + ' ' + data.lastName;
    nameEl.classList.add('loaded');
  }
  if (jobTitleEl) {
    jobTitleEl.textContent = data.position;
    jobTitleEl.classList.add('loaded');
  }
  if (locationEl) {
    locationEl.textContent = `Basé à ${data.city}`;
    locationEl.classList.add('loaded');
  }
  if (educationEl) {
    educationEl.textContent = `Formation ${data.degree}`;
    educationEl.classList.add('loaded');
  }
  if (data.description && descriptionEl) {
    descriptionEl.textContent = data.description;
    descriptionEl.classList.add('loaded');
  }
  if (data.photo) {
    const photoEl = document.querySelector('.profile-photo');
    if (photoEl) {
      photoEl.src = data.photo;
    }
  }
}

function entry(aside, title, subtitle, text) {
  return `
    <article class="entry">
      <p class="entry-aside"><span class="mark">${aside}</span></p>
      <div>
        <h3 class="entry-title">${title}</h3>
        ${subtitle ? `<p class="entry-sub">${subtitle}</p>` : ''}
        ${text ? `<p class="entry-text">${text}</p>` : ''}
      </div>
    </article>
  `;
}

function displayExperiences(experiences) {
  const container = document.querySelector('.experiences-grid');
  if (!container) return;

  container.innerHTML = experiences.map(exp => entry(exp.year, exp.title, exp.company, exp.description)).join('');
  showSection('experiences');
}

function displayDiplomes(diplomes) {
  const container = document.querySelector('.diplomes-grid');
  if (!container) return;

  container.innerHTML = diplomes.map(d => entry(d.year, d.title, d.school)).join('');
  showSection('diplomes');
}

function displayProjets(projets) {
  const container = document.querySelector('.projets-grid');
  if (!container) return;

  container.innerHTML = projets.map(p => entry(p.year || '', p.name, p.techno, p.description)).join('');
  showSection('projets');
}

function displayApplications(applications) {
  const container = document.querySelector('.apps-grid');
  if (!container) return;

  const html = applications
    .map(app => {
      const icon = app.icon?.startsWith('http')
        ? `<img src="${app.icon}" alt="" class="app-icon-img" width="18" height="18">`
        : `<span class="app-icon">${app.icon}</span>`;

      return `<a href="${app.url}" class="app-link" target="_blank" rel="noopener noreferrer">${icon}${app.name}</a>`;
    })
    .join('');

  container.innerHTML = html;
  showSection('applications');
}

function displayCompetences(competences) {
  const container = document.querySelector('.competences-grid');
  if (!container) return;

  const html = competences
    .map(comp => {
      const levelSquares = Array.from({ length: 5 }, (_, i) =>
        `<span class="level-square ${i < comp.level ? 'filled' : ''}"></span>`
      ).join('');

      return `
    <li class="competence">
      <span class="competence-name">${comp.name}</span>
      <span class="competence-level" role="img" aria-label="Niveau ${comp.level} sur 5">${levelSquares}</span>
    </li>
  `;
    })
    .join('');

  container.innerHTML = html;
  showSection('competences');
}

function displayPassions(passions) {
  const container = document.querySelector('.passions-grid');
  if (!container) return;

  const html = passions
    .map(
      passion => `
    <div class="entry entry-compact">
      <p class="entry-aside">${passion.name}</p>
      <p class="entry-text">${passion.description}</p>
    </div>
  `
    )
    .join('');

  container.innerHTML = html;
  showSection('passions');
}

function displayContact(liens) {
  const container = document.querySelector('.contact-grid');
  if (!container) return;

  const html = liens
    .map(
      item => `
    <div class="entry entry-compact">
      <p class="entry-aside">${item.label}</p>
      <p><a href="${item.url}" class="contact-value" target="_blank" rel="noopener noreferrer">${item.value}</a></p>
    </div>
  `
    )
    .join('');

  container.innerHTML = html;
  showSection('contact');
}

// =================== Data Loading Functions ===================

async function loadInfos() {
  try {
    const response = await fetch('assets/data/infos.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    displayInfos(data);
  } catch (error) {
    console.error('Infos:', error.message);
  }
}

function loadRestData() {
  const dataConfigs = [
    { file: 'experiences', fn: displayExperiences },
    { file: 'diplomes', fn: displayDiplomes },
    { file: 'projets', fn: displayProjets },
    { file: 'applications', fn: displayApplications },
    { file: 'competences', fn: displayCompetences },
    { file: 'passions', fn: displayPassions },
    { file: 'contact', fn: displayContact }
  ];

  dataConfigs.forEach(config => {
    fetch(`assets/data/${config.file}.json`)
      .then(response => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
      .then(data => config.fn(data))
      .catch(error => console.error(config.file, error.message));
  });
}

// =================== Navigation & Scroll Handler ===================

let lastScrollTop = 0;

document.addEventListener('DOMContentLoaded', () => {
  loadInfos();
  loadRestData();

  const yearElement = document.querySelector('.year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navbar = document.querySelector('.navbar');
  if (navToggle && navbar) {
    navToggle.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const printBtn = document.getElementById('print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.open('print.html', '_blank');
    });
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const navbar = document.querySelector('.navbar');
      const navbarHeight = navbar ? navbar.offsetHeight : 0;

      window.scrollTo({
        top: targetElement.offsetTop - navbarHeight,
        behavior: 'smooth'
      });

      if (navbar?.classList.contains('nav-open')) {
        navbar.classList.remove('nav-open');
        const navToggle = document.querySelector('.nav-toggle');
        if (navToggle) {
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    }
  });
});

// Hide/show navbar on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const scrollTop = window.pageYOffset;

  if (navbar.classList.contains('nav-open')) {
    navbar.classList.remove('nav-open');
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    navbar.style.transform = 'translateY(0)';
  }

  lastScrollTop = scrollTop;
});
