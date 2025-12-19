const Item = require('../models/Item');
const EOQCalculator = require('../models/ItemLogic');

exports.getIndex = async (req, res) => {
    try {
        const items = await Item.findAll(); // Async Query
        res.render('index', { items });
    } catch (err) { res.send(err); }
};

exports.getAddForm = (req, res) => {
    res.render('form');
};

exports.storePredict = async (req, res) => {
    try {
        const { name, stock, demand, orderCost, holdingCost } = req.body;
        
        // Simpan ke DB menggunakan Sequelize
        await Item.create({ name, stock, demand, orderCost, holdingCost });

        // Hitung Logika OOP
        const calc = new EOQCalculator(name, demand, orderCost, holdingCost);
        const recommendation = calc.calculate();

        res.render('results', { name, recommendation });
    } catch (err) { res.send(err); }
};