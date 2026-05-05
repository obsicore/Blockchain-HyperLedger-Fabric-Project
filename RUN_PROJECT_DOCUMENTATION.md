# University IT Asset Management System - Run Documentation

This document explains how to run the project from the correct local folder:

```text
/home/treyan07/Desktop/AssetManagement./fabcar
```

Do not run the project from the old demo folder:

```text
/home/treyan07/fabric-lab/fabric-samples/fabcar
```

## 1. Required Folder Layout

The project root must contain these folders:

```text
/home/treyan07/Desktop/AssetManagement.
  bin/
  config/
  test-network/
  fabcar/
```

Why this matters:

- `fabcar/startFabric.sh` moves into `../test-network`.
- `test-network/network.sh` expects Fabric binaries in `../bin`.
- Fabric tools expect configuration in `../config`.

## 2. Prerequisites

Make sure these are available before running the project:

```bash
docker --version
docker-compose --version
node --version
npm --version
python3 --version
```

Docker must be running. If Docker commands require permission, make sure your user is in the `docker` group or use your system's approved Docker setup.

## 3. Install Dependencies If Needed

If `node_modules` already exists, you can skip this section.

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/api-server
npm install

cd /home/treyan07/Desktop/AssetManagement./fabcar/chaincode-javascript
npm install
```

## 4. Start Fabric Network And Deploy Chaincode

Open terminal 1:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar
./startFabric.sh javascript
```

This command:

- Stops any old Fabric test network state.
- Starts the local `test-network`.
- Creates channel `mychannel`.
- Deploys chaincode named `fabcar`.
- Runs `initLedger`.
- Initializes 10 sample IT asset records.

Successful output should include messages similar to:

```text
Channel 'mychannel' joined
Chaincode definition committed on channel 'mychannel'
Invoke transaction successful
```

## 5. Enroll API Identities

In the same terminal, run:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/api-server
node enrollAdmin.js
node registerUser.js
```

Expected result:

```text
Successfully enrolled admin user "admin" and imported it into the wallet
Successfully registered and enrolled admin user "appUser" and imported it into the wallet
```

The wallet is created here:

```text
/home/treyan07/Desktop/AssetManagement./fabcar/api-server/wallet
```

## 6. Start Backend API

Keep terminal 1 open and start the backend:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/api-server
npm start
```

Expected output:

```text
Asset Management API running at port 3000
```

Backend URL:

```text
http://localhost:3000
```

## 7. Verify Backend API

Open a new terminal and run:

```bash
curl http://localhost:3000/get-asset
```

Expected result:

- JSON array is returned.
- It should contain assets like `ASSET001`, `ASSET002`, etc.

Example API URLs:

```text
http://localhost:3000/get-asset
http://localhost:3000/get-asset?key=ASSET001
http://localhost:3000/get-asset?department=CSE
http://localhost:3000/get-asset?device_type=Projector
```

## 8. Start Frontend

Open terminal 2:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/fabcar-client
python3 -m http.server 5500
```

Open this URL in the browser:

```text
http://localhost:5500
```

The frontend calls the backend at:

```text
http://localhost:3000
```

## 9. Demo Checklist

Use this order during the demo:

1. Open `http://localhost:5500`.
2. Click `Get All Assets`.
3. Search by asset ID: `ASSET001`.
4. Search by department: `CSE`.
5. Search by device type: `Projector`.
6. Create a new asset, for example `ASSET011`.
7. Update the `assigned_to` value of an existing asset.
8. Refresh all assets and show the updated ledger data.

## 10. Stop The Project

Stop frontend:

```text
Press Ctrl+C in the frontend terminal.
```

Stop backend:

```text
Press Ctrl+C in the backend terminal.
```

Stop Fabric network:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar
./networkDown.sh
```

## 11. Common Problems And Fixes

### Port 3000 Already In Use

Another backend server is already running. If it is visible in a terminal, stop it with `Ctrl+C`.

If you cannot find that terminal, identify the process:

```bash
ss -ltnp | grep ':3000'
```

Then stop the Node process shown in the output:

```bash
kill <PID>
```

After port `3000` is free, run:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/api-server
npm start
```

### Port 5500 Already In Use

Use another frontend port:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/fabcar-client
python3 -m http.server 5501
```

Then open:

```text
http://localhost:5501
```

### Wallet Error For appUser

If the API says `appUser` does not exist, rerun:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/api-server
node enrollAdmin.js
node registerUser.js
```

### Ledger Or Channel Already Exists

Run a clean restart:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar
./networkDown.sh
./startFabric.sh javascript

cd api-server
node enrollAdmin.js
node registerUser.js
npm start
```

### Docker Version Warnings

Warnings about local Fabric binary version and Docker image version being out of sync may appear. The project was verified successfully with the current local setup despite those warnings.

## 12. Correct Command Summary

Terminal 1:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar
./startFabric.sh javascript

cd api-server
node enrollAdmin.js
node registerUser.js
npm start
```

Terminal 2:

```bash
cd /home/treyan07/Desktop/AssetManagement./fabcar/fabcar-client
python3 -m http.server 5500
```

Browser:

```text
http://localhost:5500
```

API test:

```bash
curl http://localhost:3000/get-asset
```
