// Name: YOUR NAME | Student ID: YOUR ID
const form = document.querySelector('form');
const list = document.querySelector('ul');
const status = document.querySelector('[role=status]');
const controls = document.querySelectorAll('button');

async function load(params) {
  const url = new URL(form.action);
  if (params) url.search = new URLSearchParams(params);
  controls.forEach(button => { button.disabled = true; });
  list.replaceChildren();
  status.textContent = 'Loading products…';
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    for (const product of data) {
      const item = document.createElement('li');
      item.textContent = product.name + ' — SAR ' + product.price;
      list.append(item);
    }
    status.textContent = data.length ? 'Products loaded.' : 'No products found.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    controls.forEach(button => { button.disabled = false; });
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  load(new FormData(form));
});
document.querySelector('#all').addEventListener('click', () => load());
