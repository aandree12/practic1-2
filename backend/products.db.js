// Имитация базы данных товаров
let products = [
    { 
        id: 1, 
        name: "Ноутбук ASUS ROG", 
        price: 120000, 
        description: "Игровой ноутбук с RTX 4060, 16GB RAM, 512GB SSD",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e230b?w=400"
    },
    { 
        id: 2, 
        name: "Смартфон Samsung S23", 
        price: 80000, 
        description: "Флагманский смартфон, 256GB, отличная камера",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400"
    },
    { 
        id: 3, 
        name: "Наушники Sony WH-1000XM5", 
        price: 35000, 
        description: "Беспроводные наушники с активным шумоподавлением",
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400"
    },
    { 
        id: 4, 
        name: "Клавиатура Logitech MX", 
        price: 12000, 
        description: "Механическая клавиатура, подсветка, беспроводная",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400"
    },
    { 
        id: 5, 
        name: "Мышь Razer DeathAdder", 
        price: 7000, 
        description: "Игровая мышь с высоким DPI, 7 кнопок",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400"
    }
];

const ProductDB = {
    // Получить все товары
    getAll: () => {
        return [...products];
    },

    // Получить товар по ID
    getById: (id) => {
        return products.find(p => p.id === id);
    },

    // Создать новый товар
    create: (productData) => {
        const newProduct = {
            id: Date.now(),
            name: productData.name,
            price: Number(productData.price),
            description: productData.description || "Нет описания",
            image: productData.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
        };
        products.push(newProduct);
        return newProduct;
    },

    // Полностью обновить товар
    update: (id, productData) => {
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;
        
        products[index] = {
            id: id,
            name: productData.name,
            price: Number(productData.price),
            description: productData.description || products[index].description,
            image: productData.image || products[index].image
        };
        return products[index];
    },

    // Частично обновить товар
    patch: (id, productData) => {
        const product = products.find(p => p.id === id);
        if (!product) return null;
        
        if (productData.name) product.name = productData.name;
        if (productData.price) product.price = Number(productData.price);
        if (productData.description) product.description = productData.description;
        if (productData.image) product.image = productData.image;
        
        return product;
    },

    // Удалить товар
    delete: (id) => {
        const initialLength = products.length;
        products = products.filter(p => p.id !== id);
        return products.length !== initialLength;
    },

    // Поиск товаров
    search: (query) => {
        return products.filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
    }
};

module.exports = ProductDB;