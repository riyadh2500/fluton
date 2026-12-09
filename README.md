# Fluton Privacy Vault

An educational blockchain privacy application built to teach Fluton Protocol concepts through interactive story missions, quizzes, and tools.

## 🎯 Features

### 🎮 Educational Content
- **Story Mode** - 6 interactive chapters exploring blockchain privacy
- **Quiz Arena** - 60+ questions across 4 categories (Fundamentals, Privacy, FHE, ZK)
- **Knowledge Center** - 14 comprehensive lessons
- **Mini Games** - Interactive FHE Lab, ZK Challenge, and MEV Defender

### 🛠️ Privacy Tools
- **Wallet Analyzer** - Real-time blockchain wallet analysis
  - Multi-chain support (Ethereum, Arbitrum)
  - Live balance tracking with CoinGecko price API
  - Fluton Protocol shieldable token detection (ETH, USDC, WETH)
  - Transaction history and analytics
  - Privacy scoring and risk assessment

### 🏆 Gamification
- XP and leveling system
- 9 achievements to unlock
- Progress tracking across all modes
- Save/load system

## 🚀 Tech Stack

- **Frontend**: React + Vite
- **Styling**: Inline CSS with cyberpunk theme
- **APIs**: 
  - Etherscan/Arbiscan API v2 for blockchain data
  - CoinGecko API for real-time crypto prices
- **State Management**: React hooks with localStorage persistence

## 📦 Installation

```bash
npm install
npm run dev
```

Access at `http://localhost:5173`

## 🔑 API Setup

The Wallet Analyzer requires API keys:

1. **Etherscan API Key**: Already configured
   - Used for Ethereum and Arbitrum blockchain data
   
2. **CoinGecko API**: Public endpoint (no key needed)
   - Used for real-time ETH/USDC/WETH prices

## 🎨 Design

Cyberpunk-inspired UI with:
- Neon green (#00D99A) primary color
- Animated particles and scanlines
- Smooth transitions and hover effects
- Responsive grid layouts

## 📚 Educational Focus

Built to teach:
- Blockchain privacy fundamentals
- Fluton Protocol architecture
- Fully Homomorphic Encryption (FHE)
- Zero-Knowledge Proofs (ZK)
- MEV protection strategies
- Shielding and private transfers

## 🛡️ Fluton Protocol Integration

Demonstrates Fluton's privacy features:
- Privacy Pool concept
- Shieldable tokens (ETH, WETH, USDC)
- Multi-chain support (Ethereum, Arbitrum)
- Direct integration with https://app.fluton.io/

## 📄 License

Educational project - Not affiliated with official Fluton Protocol

## 🔗 Links

- Fluton Protocol: https://fluton.io
- Fluton App: https://app.fluton.io

---

Built with ❤️ for blockchain privacy education
