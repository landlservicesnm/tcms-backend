const express = require('express');
const app = express();
require('dotenv').config();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => res.send('TCMS API Running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
