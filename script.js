const containers = ['tasks--todo', 'tasks--doing', 'tasks--done'];

containers.forEach((id) => {
  const column = document.getElementById(id);
  if (!column) return;

  new Sortable(column, {
    group: 'tasks',          
    animation: 150,          
    fallbackOnBody: true,
    swapThreshold: 0.65,
    chosenClass: 'task--chosen',
    dragClass: 'task--drag',
  });
});
