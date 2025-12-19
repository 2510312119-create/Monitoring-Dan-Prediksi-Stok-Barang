const express = require('express');
const bodyParser = require('body-parser');
const expressLayouts = require('express-ejs-layouts');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sequelize = require('./config/database');
const Item = require('./models/Item');
const EOQCalculator = require('./models/ItemLogic');

const app = express();

// Setup Folders
if (!fs.existsSync('./public/uploads')) fs.mkdirSync('./public/uploads', { recursive: true });

const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => {
        cb(null, 'IMG-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

app.set('view engine', 'ejs');
app.use(expressLayouts);
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// ROUTES
app.get('/', async (req, res) => {
    const items = await Item.findAll();
    res.render('index', { items });
});

app.get('/add', (req, res) => res.render('form', { item: null }));

app.post('/predict', upload.single('image'), async (req, res) => {
    const { name, stock, demand, order_cost, holding_cost } = req.body;
    const imageName = req.file ? req.file.filename : 'default.jpg';
    await Item.create({ 
        name, stock, demand, orderCost: order_cost, holdingCost: holding_cost, image: imageName 
    });
    const calc = new EOQCalculator(name, demand, order_cost, holding_cost);
    res.render('results', { name, recommendation: calc.calculate() });
});

app.get('/edit/:id', async (req, res) => {
    const item = await Item.findByPk(req.params.id);
    res.render('form', { item });
});

app.post('/update/:id', upload.single('image'), async (req, res) => {
    const { name, stock, demand, order_cost, holding_cost } = req.body;
    const item = await Item.findByPk(req.params.id);
    let updateData = { name, stock, demand, orderCost: order_cost, holdingCost: holding_cost };
    if (req.file) updateData.image = req.file.filename;
    await item.update(updateData);
    res.redirect('/');
});

app.get('/delete/:id', async (req, res) => {
    await Item.destroy({ where: { id: req.params.id } });
    res.redirect('/');
});

sequelize.sync().then(() => {
    app.listen(3000, () => console.log('StokMaster Pro Aktif di http://localhost:3000'));
});