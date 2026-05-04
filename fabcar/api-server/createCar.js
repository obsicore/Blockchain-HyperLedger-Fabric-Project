/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * Legacy creation handler retained for FabCar lab compatibility.
 */

'use strict';

const assetsModel = require('./models/assetsModel');

async function main(params) {
    try {
        await assetsModel.createAsset(params);
        console.log('createAsset transaction has been submitted');
    } catch (error) {
        console.error(`Failed to create transaction: ${error}`);
        throw error;
    }
}

module.exports = { main };
