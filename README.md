# Real Estate Rental – API Test (Smart Contract Integration)

This repository is based on the shared **Real Estate Rental** backend project and extended with a new API endpoint for the technical test.

> Task:  
> Create a new API in the shared project that can integrate with smart contracts, fetch some info from any smart contract, and show the result in the console (no frontend needed).

---

## What I implemented

- **New endpoint**: `GET /arifapitest`
- **Route file**: `server/routes/arifapitest.js`
- **Registered in**: `server/app.js`:

  ```js
  const arifTestRoute = require('./routes/arifapitest');
  app.use('/', arifTestRoute);
