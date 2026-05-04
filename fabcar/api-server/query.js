/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * Legacy query handler retained for FabCar lab compatibility.
 */

'use strict';

const assetsModel = require('./models/assetsModel');

async function main(queryData) {
    try {
        const result = await assetsModel.findAssets(queryData);
        return result;
    } catch (error) {
        console.error(`Failed to evaluate transaction: ${error}`);
        throw error;
    }
}

module.exports = { main };
