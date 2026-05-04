/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * University IT Asset Management System - Chaincode.
 */

'use strict';

const { Contract } = require('fabric-contract-api');

class FabCar extends Contract {

    // Seed the ledger with sample IT assets across departments and device types.
    async initLedger(ctx) {
        console.info('============= START : Initialize Ledger ===========');
        const assets = [
            { device_type: 'Laptop', brand: 'Dell', purchase_year: '2023', department: 'CSE', assigned_to: 'Dr. Rahman' },
            { device_type: 'Laptop', brand: 'HP', purchase_year: '2022', department: 'CSE', assigned_to: 'Dr. Sultana' },
            { device_type: 'Projector', brand: 'Epson', purchase_year: '2021', department: 'EEE', assigned_to: 'Dr. Khan' },
            { device_type: 'Monitor', brand: 'Samsung', purchase_year: '2024', department: 'CSE', assigned_to: 'Mr. Hasan' },
            { device_type: 'Laptop', brand: 'Lenovo', purchase_year: '2023', department: 'BBA', assigned_to: 'Ms. Ahmed' },
            { device_type: 'Projector', brand: 'BenQ', purchase_year: '2020', department: 'MNS', assigned_to: 'Dr. Ali' },
            { device_type: 'Monitor', brand: 'LG', purchase_year: '2024', department: 'EEE', assigned_to: 'Mr. Karim' },
            { device_type: 'Laptop', brand: 'Apple', purchase_year: '2024', department: 'CSE', assigned_to: 'Dr. Vasa' },
            { device_type: 'Printer', brand: 'Canon', purchase_year: '2022', department: 'BBA', assigned_to: 'Ms. Begum' },
            { device_type: 'Projector', brand: 'Sony', purchase_year: '2023', department: 'CSE', assigned_to: 'Dr. Rahman' },
        ];

        for (let i = 0; i < assets.length; i++) {
            assets[i].docType = 'asset';
            const assetId = 'ASSET' + String(i + 1).padStart(3, '0');
            await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(assets[i])));
            console.info('Added <--> ', assetId, assets[i]);
        }
        console.info('============= END : Initialize Ledger ===========');
    }

    // Search by unique asset ID and return one record.
    async queryAsset(ctx, assetId) {
        const assetAsBytes = await ctx.stub.getState(assetId);
        if (!assetAsBytes || assetAsBytes.length === 0) {
            throw new Error(`Asset ${assetId} does not exist`);
        }
        console.log(assetAsBytes.toString());
        return assetAsBytes.toString();
    }

    // Create a new IT asset. Argument names stay camelCase for JavaScript callers,
    // but the ledger stores the exact snake_case fields from the requirements.
    async createAsset(ctx, assetId, deviceType, brand, purchaseYear, department, assignedTo) {
        console.info('============= START : Create Asset ===========');

        const exists = await ctx.stub.getState(assetId);
        if (exists && exists.length > 0) {
            throw new Error(`Asset ${assetId} already exists`);
        }

        const asset = {
            docType: 'asset',
            device_type: deviceType,
            brand,
            purchase_year: purchaseYear,
            department,
            assigned_to: assignedTo,
        };

        await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
        console.info('============= END : Create Asset ===========');
    }

    // Read all assets in the ledger.
    async queryAllAssets(ctx) {
        const startKey = '';
        const endKey = '';
        const allResults = [];
        for await (const { key, value } of ctx.stub.getStateByRange(startKey, endKey)) {
            const strValue = Buffer.from(value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push({ Key: key, Record: record });
        }
        console.info(allResults);
        return JSON.stringify(allResults);
    }

    // Update only the assigned_to field for an existing asset.
    async updateAssignedTo(ctx, assetId, newAssignedTo) {
        console.info('============= START : updateAssignedTo ===========');

        const assetAsBytes = await ctx.stub.getState(assetId);
        if (!assetAsBytes || assetAsBytes.length === 0) {
            throw new Error(`Asset ${assetId} does not exist`);
        }
        const asset = JSON.parse(assetAsBytes.toString());
        asset.assigned_to = newAssignedTo;

        await ctx.stub.putState(assetId, Buffer.from(JSON.stringify(asset)));
        console.info('============= END : updateAssignedTo ===========');
    }

    // Search by department.
    async queryByDepartment(ctx, departmentName) {
        const allResults = [];
        for await (const { key, value } of ctx.stub.getStateByRange('', '')) {
            const strValue = Buffer.from(value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                continue;
            }
            if (record && record.docType === 'asset' && record.department === departmentName) {
                allResults.push({ Key: key, Record: record });
            }
        }
        console.info(allResults);
        return JSON.stringify(allResults);
    }

    // Search by device type.
    async queryByDeviceType(ctx, deviceType) {
        const allResults = [];
        for await (const { key, value } of ctx.stub.getStateByRange('', '')) {
            const strValue = Buffer.from(value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                continue;
            }
            if (record && record.docType === 'asset' && record.device_type === deviceType) {
                allResults.push({ Key: key, Record: record });
            }
        }
        console.info(allResults);
        return JSON.stringify(allResults);
    }

}

module.exports = FabCar;
