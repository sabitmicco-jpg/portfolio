document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchProjects');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-title]');

  const normalize = (value) => value.toLowerCase().trim();

  const filterProjects = () => {
    const query = normalize(searchInput?.value || '');
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

    projectCards.forEach((card) => {
      const title = normalize(card.dataset.title || '');
      const tech = normalize(card.dataset.tech || '');
      const category = normalize(card.dataset.category || '');
      const textMatch = query === '' || title.includes(query) || tech.includes(query) || category.includes(query);
      const filterMatch = activeFilter === 'all' || category.includes(activeFilter) || tech.includes(activeFilter);
      card.classList.toggle('hidden', !(textMatch && filterMatch));
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      filterProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterProjects);
  }

  filterProjects();
});
