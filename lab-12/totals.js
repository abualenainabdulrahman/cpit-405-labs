// Name: YOUR NAME | Student ID: YOUR ID
const button = document.querySelector('#load');
const status = document.querySelector('[role=status]');
const list = document.querySelector('ul');

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Loading totals…';
  try {
    const response = await fetch('totals.php');
    if (!response.ok) throw new Error('Could not load the totals.');
    const totals = await response.json();
    console.log(totals);
    list.replaceChildren(...totals.map(({ name, total }) => {
      const item = document.createElement('li');
      item.textContent = name + ': ' + total;
      return item;
    }));
    status.textContent = 'Totals loaded.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
