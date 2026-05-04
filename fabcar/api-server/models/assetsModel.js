/*
 * SPDX-License-Identifier: Apache-2.0
 */

'use strict';

const fabricGateway = require('./fabricGateway');

function firstValue(params, names) {
    for (let i = 0; i < names.length; i++) {
        const value = params[names[i]];
        if (value !== undefined && value !== null && String(value).trim() !== '') {
            return String(value).trim();
        }
    }

    return '';
}

function requiredValue(params, names, label) {
    const value = firstValue(params, names);
    if (!value) {
        throw new Error(`${label} is required`);
    }

    return value;
}

async function findAssets(queryData) {
    return fabricGateway.withContract(async contract => {
        const key = firstValue(queryData, ['key', 'assetId', 'asset_id']);
        const department = firstValue(queryData, ['department']);
        const deviceType = firstValue(queryData, ['device_type', 'deviceType']);

        if (key) {
            return contract.evaluateTransaction('queryAsset', key);
        }

        if (department) {
            return contract.evaluateTransaction('queryByDepartment', department);
        }

        if (deviceType) {
            return contract.evaluateTransaction('queryByDeviceType', deviceType);
        }

        return contract.evaluateTransaction('queryAllAssets');
    });
}

async function createAsset(params) {
    const key = requiredValue(params, ['key', 'assetId', 'asset_id'], 'Asset ID');
    const deviceType = requiredValue(params, ['device_type', 'deviceType'], 'Device type');
    const brand = requiredValue(params, ['brand'], 'Brand');
    const purchaseYear = requiredValue(params, ['purchase_year', 'purchaseYear'], 'Purchase year');
    const department = requiredValue(params, ['department'], 'Department');
    const assignedTo = requiredValue(params, ['assigned_to', 'assignedTo'], 'Assigned to');

    return fabricGateway.withContract(async contract => contract.submitTransaction(
        'createAsset',
        key,
        deviceType,
        brand,
        purchaseYear,
        department,
        assignedTo
    ));
}

async function updateAssignedTo(params) {
    const key = requiredValue(params, ['key', 'assetId', 'asset_id'], 'Asset ID');
    const assignedTo = requiredValue(params, ['assigned_to', 'assignedTo'], 'Assigned to');

    return fabricGateway.withContract(async contract => contract.submitTransaction(
        'updateAssignedTo',
        key,
        assignedTo
    ));
}

module.exports = {
    findAssets,
    createAsset,
    updateAssignedTo
};
