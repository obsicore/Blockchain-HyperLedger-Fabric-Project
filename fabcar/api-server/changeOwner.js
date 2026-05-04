/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * Legacy assigned_to update handler retained for FabCar lab compatibility.
 */

'use strict';

const assetsModel = require('./models/assetsModel');

async function main(params) {
    try {
        await assetsModel.updateAssignedTo(params);
        console.log('updateAssignedTo transaction has been submitted');
    } catch (error) {
        console.error(`Failed to update assignedTo transaction: ${error}`);
        throw error;
    }
}

module.exports = { main };
