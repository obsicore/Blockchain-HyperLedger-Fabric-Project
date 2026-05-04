/*
 * University IT Asset Management API.
 */

'use strict';

const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');
const assetsRoutes = require('./routes/assetsRoutes');

const app = express();

// CORS
app.use(cors());
app.options('*', cors());

// Body parsing
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/', assetsRoutes);

app.listen(3000, () => console.log('Asset Management API running at port 3000'));
