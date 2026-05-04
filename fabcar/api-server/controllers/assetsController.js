/*
 * SPDX-License-Identifier: Apache-2.0
 */

'use strict';

const assetsModel = require('../models/assetsModel');

function parseTransactionResult(result) {
    return JSON.parse(result.toString());
}

function sendFailure(res, statusCode, message, error) {
    console.error({ err: error });
    res.status(statusCode).send({ error: message, detail: error.message });
}

async function getAssets(req, res) {
    try {
        const result = await assetsModel.findAssets(req.query);
        const parsedData = parseTransactionResult(result);

        if (req.query.key || req.query.assetId || req.query.asset_id) {
            res.send([
                {
                    Key: req.query.key || req.query.assetId || req.query.asset_id,
                    Record: parsedData
                }
            ]);
            return;
        }

        res.send(parsedData);
    } catch (error) {
        sendFailure(res, 500, 'FAILED TO GET DATA', error);
    }
}

async function createAsset(req, res) {
    try {
        await assetsModel.createAsset(req.body);
        res.send({ message: 'Asset created successfully' });
    } catch (error) {
        sendFailure(res, 500, 'FAILED TO CREATE ASSET', error);
    }
}

async function updateAssignedTo(req, res) {
    try {
        await assetsModel.updateAssignedTo(req.body);
        res.send({ message: 'Asset assigned_to updated successfully' });
    } catch (error) {
        sendFailure(res, 500, 'FAILED TO UPDATE ASSET', error);
    }
}

module.exports = {
    getAssets,
    createAsset,
    updateAssignedTo
};
