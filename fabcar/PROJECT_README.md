# University IT Asset Management System
**Built on Hyperledger Fabric**

Submitted by: Ayesha Siddika
Course: Blockchain (HyperLedger Fabric Project, Spring 2026)

## Project Description
A decentralized application that tracks university IT equipment (laptops, projectors, monitors, etc.) on a Hyperledger Fabric blockchain network. Built by extending the FabCar lab.

## Asset Schema
Each asset on the ledger is identified by a unique ID (e.g., `ASSET001`) and stores:
- `device_type` — Laptop, Projector, Monitor, Printer, Tablet, etc.
- `brand` — Dell, HP, Epson, Samsung, etc.
- `purchase_year` — Year of purchase
- `department` — CSE, EEE, BBA, MNS
- `assigned_to` — Faculty/staff member name

## Implemented Features
1. **Create** — Add new IT assets to the ledger
2. **Read All** — List every registered asset
3. **Update** — Transfer an asset's `assigned_to` to a new person
4. **Search by Asset ID** — Direct ledger lookup
5. **Search by Department** — Returns all assets in a department (e.g., all CSE assets)
6. **Search by Device Type** — Returns all assets of a type (e.g., all Projectors university-wide)

## Files Modified
| File | Description |
|---|---|
| `chaincode-javascript/lib/fabcar.js` | Rewritten chaincode with 7 functions: `initLedger`, `queryAsset`, `createAsset`, `queryAllAssets`, `updateAssignedTo`, `queryByDepartment`, `queryByDeviceType` |
| `api-server/index.js` | Express app setup for the MVC API |
| `api-server/routes/assetsRoutes.js` | Routes: `GET /get-asset`, `POST /create`, `POST /update` |
| `api-server/controllers/assetsController.js` | Request/response controller logic |
| `api-server/models/assetsModel.js` | Asset transaction model for create, read, update, and search |
| `api-server/models/fabricGateway.js` | Shared Fabric Gateway connection model |
| `api-server/query.js` | Legacy wrapper for query compatibility |
| `api-server/createCar.js` | Legacy wrapper for create compatibility |
| `api-server/changeOwner.js` | Legacy wrapper for update compatibility |
| `fabcar-client/index.html` | New asset-management UI with search-mode dropdown, table-rendered results, color-coded department badges |
| `fabcar-client/styles.css` | Updated styling to match the new UI |

## Files NOT Modified (per assignment instructions)
- `api-server/enrollAdmin.js`
- `api-server/registerUser.js`
- `startFabric.sh`

## Local Runtime Setup Change
To make the project run from `/home/treyan07/Desktop/AssetManagement.`, the required Fabric runtime folders `test-network`, `bin`, and `config` are now kept beside `fabcar`. The local `test-network` cleanup was also adjusted so stale Docker ledger volumes are removed correctly before restarting the demo.

## How to Run
Use the local project copy, not the old `fabric-samples/fabcar` demo folder.

```bash
# 1. Start the Fabric network and deploy chaincode
cd /home/treyan07/Desktop/AssetManagement./fabcar
./startFabric.sh javascript

# 2. Enroll API identities
cd api-server
node enrollAdmin.js
node registerUser.js

# 3. Start the backend API
npm start

# 4. Start the frontend in a new terminal
cd /home/treyan07/Desktop/AssetManagement./fabcar/fabcar-client
python3 -m http.server 5500
```

Open the frontend in the browser:

```text
http://localhost:5500
```

Full run documentation is available in:

```text
/home/treyan07/Desktop/AssetManagement./RUN_PROJECT_DOCUMENTATION.md
```

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/get-asset` | All assets |
| GET | `/get-asset?key=ASSET001` | Single asset by ID |
| GET | `/get-asset?department=CSE` | Filter by department |
| GET | `/get-asset?device_type=Laptop` | Filter by device type |
| POST | `/create` | Create asset (body: key, device_type, brand, purchase_year, department, assigned_to) |
| POST | `/update` | Update assigned_to (body: key, assigned_to) |
