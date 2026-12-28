const graphicsFolder = 'https://drive.google.com/drive/folders/13a8Mm3ax5sbWui2T3JKgVX06fQOhthW_';
const graphics = [
  ['1_20250813_165520_0000.png','1w2kJ2iAm_qWDinKv5p00zTfziVz3RTAW'],
  ['1_20260403_193329_0000.png','1psZ_y-kcfCqz22pr_CN6yoF2AN5dR9PZ'],
  ['Graphic design piece 01','1PsNTa9EfjW0h0xOIYOAV5I3HPHVVoWku'],
  ['Graphic design piece 02','1YIOjEmt_SEv0Cc5gQLZpCF-310tDBj4W'],
  ['Graphic design piece 03','1ZwZggA4yRKwdQnX5zu7evjfOekAcf1m4'],
  ['Graphic design piece 04','1fmNYYz5p_Kc7O8nkgpSsgtCr7XeCL67F'],
  ['Graphic design piece 05','1mU3UJcBZ0qv3OYHOu4ECDlY9a33-HiVF'],
  ['Graphic design piece 06','10X_Nj3eg0qSjmiItzUwMU8DY-zQy45yh'],
  ['Black Grunge Motivational Phone Wallpaper','1OZl8m11FVG9eYgH37sULTXUo38L3nRyB'],
  ['Breaking into Cybersecurity','1-ilSd00DpoOVkCHxnEA65GsPSQjYMQMw'],
  ['Tropical Summer Beach Party Flyer','1w02fp_Tt_6o4wzKq8G5ZU1cyDdJOcGtr'],
  ['March graphic','10JozY-fiRFZbM3wa0j3Vmc5XCWRMTli8'],
  ['Oga Satisfy Madam Well','1Lw4i1usS0f2rPW3xxFKOzex6so2EYT2N'],
  ['Ontario’s Most Expensive Neighborhoods','1qvNI91Q8yG0t3ICDT1prr9mjqOKCIkQp'],
  ['Property Posts','1vdO4R__anXaFZHI1YaZth5bEyBmPhejg'],
  ['The white','1olEuda4YJcvhMhUGjHpoC1_2tYAIUA_M'],
  ['Clean Sofa Interior Design Instagram Post','1szzwDVYsbAEV8oXjZ5uNaMuZx3IZIK6J'],
  ['Why a Construction Slowdown Is Good News','1iRsjRamCRr2epVxkXAu7SRKAZAHvv4ZM'],
  ['Why Smart Investors Are Buying in Canada','1afus6Kq5mwG_oEsOpkr2rBOkJp69-K8g'],
  ['Young Titans Flyer','1dKyBAe68VmezISqlRQcRVMzpPT1xR0eB'],
  ['Young Titans','1hU6J5ixDUHnKiuVzCBhffSXafbgLRTw'],
];

const projects = [
  ...graphics.map(([title, id]) => ({
    title,
    category: 'graphics',
    description: 'Graphic design · Artwork',
    image: `https://lh3.googleusercontent.com/d/${id}=w1200`,
    href: `https://drive.google.com/file/d/${id}/view`,
    alt: title,
  })),
  {
    title: 'Scents By Flawless', category: 'brand', description: 'Brand design · Visual identity',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/20ba38238310377.Y3JvcCwxMjUwLDk3NywwLDEwNQ.png',
    href: 'https://www.behance.net/gallery/238310377/Scents-By-Flawless', alt: 'Scents By Flawless brand design',
  },
  {
    title: 'BenzyMotors Brand Guideline', category: 'brand', description: 'Brand design · Guidelines',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/93e722235844761.Y3JvcCwxMjUwLDk3NywwLDEzNg.png',
    href: 'https://www.behance.net/gallery/235844761/BenzyMotors-Brand-Guideline', alt: 'BenzyMotors brand guideline',
  },
  {
    title: 'PlantFuel Cafe Case Study', category: 'brand', description: 'Brand design · Case study',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/06339c235656171.Y3JvcCwxMDgwLDg0NCwwLDUz.png',
    href: 'https://www.behance.net/gallery/235656171/PlantFuel-Cafe-Case-Study', alt: 'PlantFuel Cafe case study',
  },
];

const grid = document.querySelector('#project-grid');
const filters = document.querySelectorAll('.filter');

function renderProjects(filter = 'all') {
  const visible = projects.filter((project) => filter === 'all' || project.category === filter);
  grid.innerHTML = visible.map((project) => `
    <article class="project" data-category="${project.category}">
      <a class="project-link" href="${project.href}" target="_blank" rel="noreferrer" aria-label="View ${project.title}">
        <div class="project-art project-image-wrap"><img class="project-image" src="${project.image}" alt="${project.alt}" loading="lazy"><span class="image-arrow" aria-hidden="true">↗</span></div>
        <div class="project-meta"><div><h3>${project.title}</h3><p>${project.description}</p></div><span class="project-year">VIEW <b>↗</b></span></div>
      </a>
    </article>`).join('');
}

const pageCategory = document.body.dataset.category || 'all';

filters.forEach((button) => {
  const active = button.dataset.filter === pageCategory;
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
});

renderProjects(pageCategory);

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderProjects(selected);
  });
});
