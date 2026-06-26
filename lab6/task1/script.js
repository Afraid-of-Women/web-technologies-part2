let state = {
    products: [],
    filterBy: null,
    sortBy: null
};
const addProduct = (products, newProduct) => [...products, newProduct];

const removeProduct = (products, id) => products.filter(p => p.id !== id);

const updateProduct = (products, updatedProduct) => 
    products.map(p => p.id === updatedProduct.id ? updatedProduct : p);

const calculateTotal = (products) => 
    products.reduce((sum, p) => sum + p.price, 0);

const filterProducts = (products, category) => {
    if (!category) return products;
    return products.filter(p => p.category === category);
};

const sortProducts = (products, sortType) => {
    if (!sortType) return products;
    return [...products].sort((a, b) => {
        if (sortType === 'price') return a.price - b.price;
        if (sortType === 'createdAt') return a.createdAt - b.createdAt;
        if (sortType === 'updatedAt') return a.updatedAt - b.updatedAt;
        return 0;
    });
};

const generateId = () => 'id-' + Math.random().toString(36).substr(2, 9);

function render() {
    const listElement = document.getElementById('product-list');
    const emptyMsg = document.getElementById('empty-message');
    const totalSum = document.getElementById('total-sum');

    listElement.innerHTML = '';

    let displayProducts = filterProducts(state.products, state.filterBy);
    displayProducts = sortProducts(displayProducts, state.sortBy);

    if (displayProducts.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }

    totalSum.textContent = calculateTotal(displayProducts).toFixed(2);

    displayProducts.forEach(product => {
        const li = document.createElement('li');
        li.className = 'product-card';
        li.dataset.id = product.id; 

        li.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <span class="prod-id">ID: ${product.id}</span>
                <span class="prod-name">${product.name}</span>
                <span class="prod-cat">${product.category}</span>
                <span class="prod-price">${product.price.toFixed(2)} ₴</span>
                <div class="card-actions">
                    <button class="btn-edit" data-action="edit">Редагувати</button>
                    <button class="btn-delete" data-action="delete">Видалити</button>
                </div>
            </div>
        `;
        listElement.appendChild(li);
    });
}

function showToast(message) {
    const snackbar = document.getElementById('snackbar');
    snackbar.textContent = message;
    snackbar.classList.add('show');
    
    setTimeout(() => {
        snackbar.classList.remove('show');
    }, 3000);
}

const modal = document.getElementById('modal');
const form = document.getElementById('product-form');
const modalTitle = document.getElementById('modal-title');

function openModal(editMode = false, product = null) {
    modal.classList.remove('hidden');
    if (editMode && product) {
        modalTitle.textContent = 'Редагувати товар';
        document.getElementById('prod-id').value = product.id;
        document.getElementById('prod-name').value = product.name;
        document.getElementById('prod-price').value = product.price;
        document.getElementById('prod-category').value = product.category;
        document.getElementById('prod-image').value = product.image;
    } else {
        modalTitle.textContent = 'Додати новий товар';
        form.reset();
        document.getElementById('prod-id').value = '';
    }
}

function closeModal() {
    modal.classList.add('hidden');
    form.reset();
}

form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const idInput = document.getElementById('prod-id').value;
    const name = document.getElementById('prod-name').value;
    const price = parseFloat(document.getElementById('prod-price').value);
    const category = document.getElementById('prod-category').value;
    const image = document.getElementById('prod-image').value;
    const now = Date.now();

    if (idInput) {
        const existingProduct = state.products.find(p => p.id === idInput);
        const updatedProduct = {
            ...existingProduct,
            name, price, category, image,
            updatedAt: now
        };
        state.products = updateProduct(state.products, updatedProduct);
        showToast(`Успішне оновлення: [${updatedProduct.id}] ${updatedProduct.name}`);
    } else {
        const newProduct = {
            id: generateId(),
            name, price, category, image,
            createdAt: now,
            updatedAt: now
        };
        state.products = addProduct(state.products, newProduct);
    }

    closeModal();
    render();
});

document.getElementById('btn-add-new').addEventListener('click', () => openModal(false));
document.getElementById('btn-cancel').addEventListener('click', closeModal);

document.getElementById('product-list').addEventListener('click', function(e) {
    const action = e.target.dataset.action;
    if (!action) return;

    const card = e.target.closest('.product-card');
    const id = card.dataset.id;

    if (action === 'delete') {
        card.classList.add('removing');
        
        setTimeout(() => {
            state.products = removeProduct(state.products, id);
            showToast('Товар успішно видалено зі списку');
            render();
        }, 400);
    }

    if (action === 'edit') {
        const productToEdit = state.products.find(p => p.id === id);
        openModal(true, productToEdit);
    }
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        state.filterBy = e.target.dataset.category;
        render();
    });
});

document.getElementById('btn-reset-filter').addEventListener('click', () => {
    state.filterBy = null;
    render();
});

document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        state.sortBy = e.target.dataset.sort;
        render();
    });
});

document.getElementById('btn-reset-sort').addEventListener('click', () => {
    state.sortBy = null;
    render();
});

render();