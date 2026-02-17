// URL нашего API (бэкенд)
const API_URL = 'http://localhost:3001/api';

// Загружаем товары при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});

// Функция загрузки товаров из API
async function loadProducts() {
    try {
        const container = document.getElementById('products-container');
        container.innerHTML = '<div class="loading">Загрузка товаров...</div>';
        
        // Делаем запрос к API
        const response = await fetch(`${API_URL}/products`);
        const result = await response.json();
        
        if (result.success) {
            renderProducts(result.data);
        } else {
            showError('Не удалось загрузить товары');
        }
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Ошибка соединения с сервером. Убедитесь, что бэкенд запущен на порту 3001');
    }
}

// Функция отрисовки товаров
function renderProducts(products) {
    const container = document.getElementById('products-container');
    
    if (products.length === 0) {
        container.innerHTML = '<div class="loading">Товаров пока нет</div>';
        return;
    }
    
    // Создаем HTML для каждого товара
    const productsHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img class="product-card__image" 
                 src="${product.image}" 
                 alt="${product.name}" 
                 onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'">
            <div class="product-card__content">
                <h3 class="product-card__title">${product.name}</h3>
                <p class="product-card__description">${product.description || 'Нет описания'}</p>
                <div class="product-card__price">${product.price.toLocaleString()} ₽</div>
                <div class="product-card__buttons">
                    <button class="product-card__button" onclick="addToCart(${product.id}, '${product.name}')">
                        🛒 В корзину
                    </button>
                    <button class="product-card__button product-card__button--details" onclick="showDetails(${product.id})">
                        ℹ️ Подробнее
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = productsHTML;
}

// Функция показа ошибки
function showError(message) {
    const container = document.getElementById('products-container');
    container.innerHTML = `
        <div class="loading" style="color: #e74c3c;">
            ❌ ${message}
            <br>
            <small style="font-size: 14px;">Запустите бэкенд: cd backend && npm run dev</small>
        </div>
    `;
}

// Функция добавления в корзину
function addToCart(id, name) {
    alert(`✅ Товар "${name}" добавлен в корзину!\nID: ${id}`);
}

// Функция показа деталей товара
async function showDetails(id) {
    try {
        const response = await fetch(`${API_URL}/products/${id}`);
        const result = await response.json();
        
        if (result.success) {
            const p = result.data;
            alert(`
                🏷️ ${p.name}
                💰 ${p.price.toLocaleString()} ₽
                📝 ${p.description}
                🆔 ID: ${p.id}
            `);
        }
    } catch (error) {
        alert('Ошибка получения данных');
    }
}

// Функция для поиска (можно вызвать из консоли)
async function searchProducts(query) {
    if (!query) {
        alert('Введите поисковый запрос');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/search?q=${encodeURIComponent(query)}`);
        const result = await response.json();
        
        if (result.success) {
            renderProducts(result.data);
        }
    } catch (error) {
        showError('Ошибка поиска');
    }
}

// Функция для тестирования создания товара (через консоль)
async function testCreateProduct() {
    const newProduct = {
        name: "Тестовый товар",
        price: 9999,
        description: "Это тестовый товар, созданный через API"
    };
    
    const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
    });
    
    const result = await response.json();
    console.log('Результат создания:', result);
    
    if (result.success) {
        loadProducts(); // Перезагружаем товары
    }
}