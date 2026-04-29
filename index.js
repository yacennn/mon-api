const express = require('express');
const app = express();
app.use(express.json());


const users = [
    { id: 1, nom: 'Ahmed', email: 'ahmed@gmail.com' },
    { id: 2, nom: 'Sara',  email: 'sara@gmail.com' },
    { id: 3, nom: 'Yacen', email: 'yacen@gmail.com' }
];

const products = [
    { id: 1, nom: 'Produit 1', prix: 10 },
    { id: 2, nom: 'Produit 2', prix: 20 },
    { id: 3, nom: 'Produit 3', prix: 30 }
];


app.get('/', (req, res) => {
    res.send('Bienvenue dans mon API 🚀');
});


app.get('/users', (req, res) => {
    res.json(users);
});


app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: "L'API fonctionne correctement ✅" });
});


app.listen(3000, () => {
    console.log('Serveur démarré sur le port 3000');
});