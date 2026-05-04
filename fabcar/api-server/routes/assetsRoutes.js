/*
 * SPDX-License-Identifier: Apache-2.0
 */

'use strict';

const express = require('express');
const assetsController = require('../controllers/assetsController');

const router = express.Router();

router.get('/get-asset', assetsController.getAssets);
router.post('/create', assetsController.createAsset);
router.post('/update', assetsController.updateAssignedTo);

module.exports = router;
