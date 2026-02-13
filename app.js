const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [
    { id: 1, name: 'Телефон', price: 25000 },
    { id: 2, name: 'Наушники', price: 3000 },
    { id: 3, name: 'Чехол', price: 500 }
];

app.get('/products', (req, res) => {
    res.json(products); 
});

app.get('/products/:id', (req, res) => {
  
    const product = products.find(p => p.id == req.params.id);
    
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    res.json(product);
});

app.post('/products', (req, res) => {
  
    const productName = req.body.name;
    const productPrice = req.body.price;
    
    if (!productName || !productPrice) {
        return res.status(400).json({ message: 'Нужно указать name и price' });
    }
    
    const newProduct = {
        id: Date.now(), 
        name: productName,
        price: productPrice
    };
    
    products.push(newProduct);
    
    res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    const newName = req.body.name;
    const newPrice = req.body.price;
    
    if (newName !== undefined) {
        product.name = newName;
    }
    if (newPrice !== undefined) {
        product.price = newPrice;
    }
    
    res.json(product);
});

app.delete('/products/:id', (req, res) => {

    const product = products.find(p => p.id == req.params.id);
    
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    products = products.filter(p => p.id != req.params.id);
    
    res.json({ message: 'Товар удален' });
});

app.listen(port, () => {
    console.log('Сервер запущен!');
    console.log('Перейди по адресу: http://localhost:' + port + '/products');
});