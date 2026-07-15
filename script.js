const form = document.getElementById('recipe-form');
const nameInput = document.getElementById('recipe-name');
const descriptionInput = document.getElementById('recipe-description');
const recipeList = document.getElementById('recipe-list');
const recipeCount = document.getElementById('recipe-count');

const recipes = [
  {
    name: 'Avocado Toast',
    description: 'Crunchy sourdough topped with mashed avocado, lemon, olive oil, and chili flakes.',
    favorite: false
  },
  {
    name: 'Berry Smoothie Bowl',
    description: 'A creamy mixed berry base finished with granola, banana, and fresh fruit.',
    favorite: true
  },
  {
    name: 'One-Pan Chicken',
    description: 'Roasted chicken thighs with sweet potatoes, green beans, and rosemary.',
    favorite: false
  }
];

function getSortedRecipes() {
  return recipes
    .map((recipe, index) => ({ recipe, index }))
    .sort((a, b) => {
      if (a.recipe.favorite === b.recipe.favorite) {
        return a.recipe.name.localeCompare(b.recipe.name);
      }
      return b.recipe.favorite - a.recipe.favorite;
    });
}

function renderRecipes() {
  recipeList.innerHTML = '';

  if (recipes.length === 0) {
    recipeList.innerHTML = '<li class="recipe-card"><p>No recipes added yet. Use the form to add one.</p></li>';
  }

  getSortedRecipes().forEach(({ recipe, index }) => {
    const item = document.createElement('li');
    item.className = 'recipe-card';

    item.innerHTML = `
      <header>
        <div>
          <h3>${recipe.name}</h3>
        </div>
        <div class="card-actions">
          <button class="btn favorite-btn ${recipe.favorite ? 'active' : ''}" type="button" data-action="favorite" data-index="${index}" aria-label="Toggle favorite">
            ★
          </button>
          <button class="btn btn-danger" type="button" data-action="delete" data-index="${index}">Delete</button>
        </div>
      </header>
      <p>${recipe.description}</p>
    `;

    item.querySelector('[data-action="favorite"]').addEventListener('click', () => toggleFavorite(index));
    item.querySelector('[data-action="delete"]').addEventListener('click', () => deleteRecipe(index));

    recipeList.appendChild(item);
  });

  recipeCount.textContent = `${recipes.length} ${recipes.length === 1 ? 'recipe' : 'recipes'}`;
}

function toggleFavorite(index) {
  recipes[index].favorite = !recipes[index].favorite;
  renderRecipes();
}

function deleteRecipe(index) {
  recipes.splice(index, 1);
  renderRecipes();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!name || !description) {
    return;
  }

  recipes.unshift({ name, description, favorite: false });
  form.reset();
  nameInput.focus();
  renderRecipes();
}

form.addEventListener('submit', handleFormSubmit);
renderRecipes();
