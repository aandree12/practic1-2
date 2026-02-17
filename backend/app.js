const express = require('express');
const cors = require('cors');
const ProductDB = require('./products.db');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors()); // Разрешаем запросы с фронтенда
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
    next();
});

// ============ API МАРШРУТЫ ============

// 1. Информация об API
app.get('/', (req, res) => {
    res.json({
        api: "Products CRUD API",
        version: "1.0.0",
        endpoints: {
            getAll: { method: "GET", url: "/api/products" },
            getById: { method: "GET", url: "/api/products/:id" },
            create: { method: "POST", url: "/api/products", body: { name: "string", price: "number", description: "string (optional)", image: "string (optional)" } },
            update: { method: "PUT", url: "/api/products/:id", body: { name: "string", price: "number", description: "string", image: "string" } },
            patch: { method: "PATCH", url: "/api/products/:id", body: { name: "string (optional)", price: "number (optional)", description: "string (optional)", image: "string (optional)" } },
            delete: { method: "DELETE", url: "/api/products/:id" },
            search: { method: "GET", url: "/api/search?q=запрос" }
        },
        products_count: ProductDB.getAll().length
    });
});

// 2. Получить все товары
app.get('/api/products', (req, res) => {
    const products = ProductDB.getAll();
    res.json({
        success: true,
        count: products.length,
        data: products
    });
});

// 3. Получить товар по ID
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = ProductDB.getById(id);
    
    if (!product) {
        return res.status(404).json({
            success: false,
            message: `Товар с ID ${id} не найден`
        });
    }
    
    res.json({
        success: true,
        data: product
    });
});

// 4. Создать новый товар
app.post('/api/products', (req, res) => {
    const { name, price, description, image } = req.body;
    
    if (!name || !price) {
        return res.status(400).json({
            success: false,
            message: "Поля name и price обязательны"
        });
    }
    
    const newProduct = ProductDB.create({ name, price, description, image });
    
    res.status(201).json({
        success: true,
        message: "Товар создан",
        data: newProduct
    });
});

// 5. Полностью обновить товар
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, description, image } = req.body;
    
    if (!name || !price) {
        return res.status(400).json({
            success: false,
            message: "Поля name и price обязательны"
        });
    }
    
    const updatedProduct = ProductDB.update(id, { name, price, description, image });
    
    if (!updatedProduct) {
        return res.status(404).json({
            success: false,
            message: `Товар с ID ${id} не найден`
        });
    }
    
    res.json({
        success: true,
        message: "Товар полностью обновлен",
        data: updatedProduct
    });
});

// 6. Частично обновить товар
app.patch('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedProduct = ProductDB.patch(id, req.body);
    
    if (!updatedProduct) {
        return res.status(404).json({
            success: false,
            message: `Товар с ID ${id} не найден`
        });
    }
    
    res.json({
        success: true,
        message: "Товар обновлен",
        data: updatedProduct
    });
});

// 7. Удалить товар
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = ProductDB.delete(id);
    
    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: `Товар с ID ${id} не найден`
        });
    }
    
    res.json({
        success: true,
        message: "Товар удален"
    });
});

// 8. Поиск товаров
app.get('/api/search', (req, res) => {
    const query = req.query.q;
    
    if (!query) {
        return res.status(400).json({
            success: false,
            message: "Укажите параметр q для поиска"
        });
    }
    
    const results = ProductDB.search(query);
    
    res.json({
        success: true,
        query,
        count: results.length,
        data: results
    });
});

// 404 обработчик
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: `Маршрут ${req.method} ${req.originalUrl} не найден`
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 BACKEND СЕРВЕР ЗАПУЩЕН');
    console.log('='.repeat(60));
    console.log(`📡 Порт: ${PORT}`);
    console.log(`🌐 API URL: http://localhost:${PORT}`);
    console.log('='.repeat(60));
    console.log('📋 Доступные маршруты:');
    console.log(`   GET    http://localhost:${PORT}/`);
    console.log(`   GET    http://localhost:${PORT}/api/products`);
    console.log(`   GET    http://localhost:${PORT}/api/products/1`);
    console.log(`   POST   http://localhost:${PORT}/api/products`);
    console.log(`   PUT    http://localhost:${PORT}/api/products/1`);
    console.log(`   PATCH  http://localhost:${PORT}/api/products/1`);
    console.log(`   DELETE http://localhost:${PORT}/api/products/1`);
    console.log(`   GET    http://localhost:${PORT}/api/search?q=ноут`);
    console.log('='.repeat(60) + '\n');
});