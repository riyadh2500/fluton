# 🔑 API Setup Guide for Wallet Analyzer

## Step 1: Get Etherscan API Key

1. Go to: https://etherscan.io/register
2. Create a free account
3. Verify your email
4. Go to: https://etherscan.io/myapikey
5. Click "Add" button
6. Give it a name (e.g., "Privacy Vault")
7. Copy your API key

## Step 2: Get Arbiscan API Key

1. Go to: https://arbiscan.io/register
2. Create a free account
3. Verify your email
4. Go to: https://arbiscan.io/myapikey
5. Click "Add" button
6. Give it a name (e.g., "Privacy Vault")
7. Copy your API key

## Step 3: Add API Keys to the Project

Open file: `src/tools/WalletAnalyzer.jsx`

Find these lines at the top:
```javascript
const ETHERSCAN_API = 'YOUR_ETHERSCAN_API_KEY_HERE'
const ARBISCAN_API = 'YOUR_ARBISCAN_API_KEY_HERE'
```

Replace with your actual API keys:
```javascript
const ETHERSCAN_API = 'ABC123XYZ...'  // Your Etherscan API key
const ARBISCAN_API = 'DEF456UVW...'   // Your Arbiscan API key
```

## Important Notes:

- ✅ Both APIs are **FREE**
- ✅ No credit card required
- ✅ Rate limit: 5 requests/second (enough for personal use)
- ⚠️ Never commit API keys to public repositories
- ⚠️ Keep your API keys secure

## Done!

After adding your API keys, the Wallet Analyzer will fetch real blockchain data! 🎉
