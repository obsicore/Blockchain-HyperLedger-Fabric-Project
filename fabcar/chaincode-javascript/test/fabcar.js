/*
 * SPDX-License-Identifier: Apache-2.0
 */

'use strict';

const { expect } = require('chai');
const FabCar = require('../lib/fabcar');

class MockStub {

    constructor() {
        this.state = new Map();
    }

    async putState(key, value) {
        this.state.set(key, Buffer.from(value));
    }

    async getState(key) {
        return this.state.get(key) || Buffer.alloc(0);
    }

    async *getStateByRange() {
        const sortedEntries = Array.from(this.state.entries()).sort();
        for (const entry of sortedEntries) {
            yield { key: entry[0], value: entry[1] };
        }
    }

}

describe('University IT Asset Management chaincode', () => {
    let contract;
    let ctx;

    beforeEach(() => {
        contract = new FabCar();
        ctx = { stub: new MockStub() };
    });

    it('initializes the ledger with the required asset schema', async () => {
        await contract.initLedger(ctx);

        const assets = JSON.parse(await contract.queryAllAssets(ctx));

        expect(assets).to.have.lengthOf(10);
        expect(assets[0]).to.deep.equal({
            Key: 'ASSET001',
            Record: {
                docType: 'asset',
                device_type: 'Laptop',
                brand: 'Dell',
                purchase_year: '2023',
                department: 'CSE',
                assigned_to: 'Dr. Rahman'
            }
        });
    });

    it('creates and reads a new IT asset', async () => {
        await contract.createAsset(ctx, 'ASSET011', 'Tablet', 'Apple', '2025', 'CSE', 'Dr. Ahmed');

        const asset = JSON.parse(await contract.queryAsset(ctx, 'ASSET011'));

        expect(asset).to.deep.equal({
            docType: 'asset',
            device_type: 'Tablet',
            brand: 'Apple',
            purchase_year: '2025',
            department: 'CSE',
            assigned_to: 'Dr. Ahmed'
        });
    });

    it('prevents duplicate asset IDs', async () => {
        await contract.createAsset(ctx, 'ASSET011', 'Tablet', 'Apple', '2025', 'CSE', 'Dr. Ahmed');

        let error;
        try {
            await contract.createAsset(ctx, 'ASSET011', 'Laptop', 'Dell', '2024', 'EEE', 'Dr. Khan');
        } catch (err) {
            error = err;
        }

        expect(error).to.be.an('error');
        expect(error.message).to.equal('Asset ASSET011 already exists');
    });

    it('updates only assigned_to for an existing asset', async () => {
        await contract.createAsset(ctx, 'ASSET011', 'Tablet', 'Apple', '2025', 'CSE', 'Dr. Ahmed');
        await contract.updateAssignedTo(ctx, 'ASSET011', 'Dr. Karim');

        const asset = JSON.parse(await contract.queryAsset(ctx, 'ASSET011'));

        expect(asset.assigned_to).to.equal('Dr. Karim');
        expect(asset.device_type).to.equal('Tablet');
    });

    it('searches by department and device type', async () => {
        await contract.initLedger(ctx);

        const cseAssets = JSON.parse(await contract.queryByDepartment(ctx, 'CSE'));
        const projectors = JSON.parse(await contract.queryByDeviceType(ctx, 'Projector'));

        expect(cseAssets.map(asset => asset.Key)).to.deep.equal([
            'ASSET001',
            'ASSET002',
            'ASSET004',
            'ASSET008',
            'ASSET010'
        ]);
        expect(projectors.map(asset => asset.Key)).to.deep.equal([
            'ASSET003',
            'ASSET006',
            'ASSET010'
        ]);
    });

    it('handles non-JSON ledger records during range scans', async () => {
        ctx.stub.state.set('BROKEN', Buffer.from('not-json'));

        const allAssets = JSON.parse(await contract.queryAllAssets(ctx));
        const departmentAssets = JSON.parse(await contract.queryByDepartment(ctx, 'CSE'));
        const deviceTypeAssets = JSON.parse(await contract.queryByDeviceType(ctx, 'Laptop'));

        expect(allAssets).to.deep.equal([
            {
                Key: 'BROKEN',
                Record: 'not-json'
            }
        ]);
        expect(departmentAssets).to.deep.equal([]);
        expect(deviceTypeAssets).to.deep.equal([]);
    });

    it('throws clear errors when an asset ID does not exist', async () => {
        let queryError;
        let updateError;

        try {
            await contract.queryAsset(ctx, 'ASSET404');
        } catch (err) {
            queryError = err;
        }

        try {
            await contract.updateAssignedTo(ctx, 'ASSET404', 'Dr. Nobody');
        } catch (err) {
            updateError = err;
        }

        expect(queryError.message).to.equal('Asset ASSET404 does not exist');
        expect(updateError.message).to.equal('Asset ASSET404 does not exist');
    });
});
