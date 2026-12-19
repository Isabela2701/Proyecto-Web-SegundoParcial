const branchForm = document.querySelector('.branch-filter');
const branchQuery = document.querySelector('#branch-query');
const branchStatus = document.querySelector('#branch-status');
const branchEmpty = document.querySelector('#branch-empty');
const branches = [...document.querySelectorAll('.branch-card')];
const groupHeadings = [...document.querySelectorAll('[data-group-title]')];

function normalizeText(value) {
  return value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function filterBranches() {
  const query = normalizeText(branchQuery?.value ?? '');
  let visibleCount = 0;
  branches.forEach((branch) => {
    const groupLabel = branch.dataset.group === 'militar' ? 'bibliotecas de formación militar' : 'bibliotecas universitarias';
    const searchable = normalizeText(`${groupLabel} ${branch.dataset.search} ${branch.textContent}`);
    const visible = query === '' || searchable.includes(query);
    branch.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  groupHeadings.forEach((heading) => {
    const groupBranches = branches.filter((branch) => branch.dataset.group === heading.dataset.groupTitle);
    const groupVisible = groupBranches.filter((branch) => !branch.hidden).length;
    heading.hidden = groupVisible === 0;
    const count = heading.querySelector('span');
    if (count) count.textContent = `${groupVisible} ${groupVisible === 1 ? 'sede' : 'sedes'}`;
  });
  if (branchEmpty) branchEmpty.hidden = visibleCount !== 0;
  if (branchStatus) {
    branchStatus.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? 'biblioteca encontrada' : 'bibliotecas encontradas'}.`
      : `Se muestran las ${visibleCount} bibliotecas.`;
  }
}

branchForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  filterBranches();
});
branchQuery?.addEventListener('input', filterBranches);
branchForm?.addEventListener('reset', () => requestAnimationFrame(filterBranches));
filterBranches();
