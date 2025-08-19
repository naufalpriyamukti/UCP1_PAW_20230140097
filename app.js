require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const bukuRoutes = require('./routes/bukuRoutes');

const app = express();


app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


app.use('/buku', bukuRoutes);


app.get('/', (req, res) => {
    res.redirect('/buku');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Server running on port http://localhost:${PORT}`);
});