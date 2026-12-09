import React, { useState } from 'react'

const ETHERSCAN_API = 'QWDP1S28MKVYBFS5682TH13A9N6BACRYS7'
const FLUTON_APP_URL = 'https://app.fluton.io/'
const COINGECKO_API = 'https://api.coingecko.com/api/v3/simple/price'

// Fluton Protocol supported tokens per chain
const FLUTON_SUPPORTED_TOKENS = {
  ethereum: ['ETH', 'WETH', 'USDC'],
  arbitrum: ['ETH', 'WETH', 'USDC']
}

// Token contract addresses for Ethereum Mainnet
const TOKEN_ADDRESSES_ETHEREUM = {
  'USDC': '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  'WETH': '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2'
}

// Token contract addresses for Arbitrum
const TOKEN_ADDRESSES_ARBITRUM = {
  'USDC': '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
  'WETH': '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1'
}

export default function WalletAnalyzer({ goTo }) {
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState('')
  const [walletData, setWalletData] = useState(null)
  const [selectedChain, setSelectedChain] = useState('ethereum')
  const [error, setError] = useState(null)

  const analyzeWallet = async () => {
    if (!address || address.length !== 42 || !address.startsWith('0x')) {
      setError('❌ Please enter a valid Ethereum address (0x...)')
      return
    }

    console.log('🚀 Starting wallet analysis...')
    setLoading(true)
    setError(null)
    setWalletData(null)
    setLoadingProgress('Initializing...')

    // Add timeout protection
    const timeoutId = setTimeout(() => {
      setError('⏱️ Request timed out. Please try again.')
      setLoading(false)
      setLoadingProgress('')
    }, 30000) // 30 second timeout

    try {
      const isEthereum = selectedChain === 'ethereum'
      
      // All chains use api.etherscan.io in V2
      const baseUrl = 'https://api.etherscan.io/v2/api'
      const chainId = isEthereum ? '1' : '42161'
      
      console.log('🔍 Analyzing wallet:', address, 'on', selectedChain, 'chainid:', chainId)
      console.log('🔗 API Base URL:', baseUrl)
      console.log('🌐 Chain Selected:', selectedChain === 'ethereum' ? 'ETHEREUM MAINNET (chainid=1)' : 'ARBITRUM ONE (chainid=42161)')
      setLoadingProgress('Connecting to blockchain...')

      // 0. Fetch real-time crypto prices from CoinGecko
      setLoadingProgress('Fetching real-time prices...')
      console.log('💰 Fetching real-time prices from CoinGecko...')
      
      let ethPrice = 3500 // fallback
      let usdcPrice = 1
      
      try {
        const priceUrl = `${COINGECKO_API}?ids=ethereum,usd-coin,weth&vs_currencies=usd`
        const priceRes = await fetch(priceUrl)
        const priceData = await priceRes.json()
        
        if (priceData.ethereum && priceData.ethereum.usd) {
          ethPrice = priceData.ethereum.usd
          console.log(`✅ Real ETH Price: $${ethPrice}`)
        }
        if (priceData['usd-coin'] && priceData['usd-coin'].usd) {
          usdcPrice = priceData['usd-coin'].usd
          console.log(`✅ Real USDC Price: $${usdcPrice}`)
        }
      } catch (priceErr) {
        console.warn('⚠️ Failed to fetch real-time prices, using fallback:', priceErr)
      }

      // 1. Get ETH Balance
      const ethBalanceUrl = `${baseUrl}?chainid=${chainId}&module=account&action=balance&address=${address}&tag=latest&apikey=${ETHERSCAN_API}`
      console.log('🔗 Fetching from URL:', ethBalanceUrl)
      
      setLoadingProgress('Fetching ETH balance...')
      
      let ethRes
      try {
        ethRes = await fetch(ethBalanceUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          mode: 'cors'
        })
      } catch (fetchErr) {
        console.error('❌ Fetch error:', fetchErr)
        throw new Error(`Network error: Unable to connect to ${selectedChain} API. ${fetchErr.message}`)
      }
      
      console.log('✅ Response received - Status:', ethRes.status, ethRes.statusText)
      
      if (ethRes.status === 404) {
        throw new Error(`API endpoint not found (404). The ${selectedChain} API might be temporarily unavailable.`)
      }
      
      if (!ethRes.ok) {
        let errorText = ''
        try {
          errorText = await ethRes.text()
        } catch (e) {
          errorText = 'Unable to read error response'
        }
        console.error('❌ HTTP Error Response:', errorText)
        throw new Error(`API returned error ${ethRes.status}: ${errorText || ethRes.statusText}`)
      }
      
      const ethText = await ethRes.text()
      console.log('ETH Response (raw):', ethText.substring(0, 200)) // First 200 chars only
      
      if (!ethText) {
        throw new Error('Empty response from API')
      }
      
      let ethData
      try {
        ethData = JSON.parse(ethText)
      } catch (parseErr) {
        console.error('JSON Parse Error:', parseErr)
        console.error('Response text:', ethText)
        throw new Error(`Invalid JSON response: ${parseErr.message}`)
      }
      
      console.log('ETH Response (parsed):', ethData)
      
      if (!ethData || typeof ethData !== 'object') {
        throw new Error('Invalid response format')
      }
      
      if (ethData.status !== '1') {
        throw new Error(ethData.message || ethData.result || 'Failed to fetch ETH balance')
      }

      const ethBalance = ethData.result ? (parseInt(ethData.result) / 1e18) : 0
      console.log('✅ ETH Balance:', ethBalance, 'ETH')
      console.log('   ETH Balance Raw:', ethData.result)
      console.log('   ETH USD Value (at $' + ethPrice + '):', (ethBalance * ethPrice).toFixed(2))

      const tokens = []
      
      // Always add ETH to tokens (even if 0)
      const ethToken = {
        symbol: 'ETH',
        name: selectedChain === 'ethereum' ? 'Ethereum' : 'Arbitrum ETH',
        balance: ethBalance.toFixed(6),
        icon: '⟠',
        usdValue: (ethBalance * ethPrice).toFixed(2),
        shieldable: true,
        shielded: false
      }
      tokens.push(ethToken)
      console.log('Added ETH token:', ethToken)

      // 2. Get Token Balances (USDC, WETH)
      setLoadingProgress('Fetching token balances...')
      const tokenAddresses = isEthereum ? TOKEN_ADDRESSES_ETHEREUM : TOKEN_ADDRESSES_ARBITRUM
      
      for (const [symbol, contractAddress] of Object.entries(tokenAddresses)) {
        try {
          const tokenBalanceUrl = `${baseUrl}?chainid=${chainId}&module=account&action=tokenbalance&contractaddress=${contractAddress}&address=${address}&tag=latest&apikey=${ETHERSCAN_API}`
          
          console.log(`Fetching ${symbol} balance...`)
          const tokenRes = await fetch(tokenBalanceUrl)
          
          if (!tokenRes.ok) {
            console.warn(`HTTP Error fetching ${symbol}:`, tokenRes.status)
            continue
          }
          
          const tokenText = await tokenRes.text()
          let tokenData
          
          try {
            tokenData = JSON.parse(tokenText)
          } catch (parseErr) {
            console.warn(`JSON Parse Error for ${symbol}:`, parseErr)
            continue
          }
          
          if (tokenData.status === '1' && tokenData.result) {
            const decimals = symbol === 'USDC' ? 6 : 18
            const balance = parseInt(tokenData.result) / Math.pow(10, decimals)
            
            if (balance > 0) {
              const usdPrice = symbol === 'USDC' ? usdcPrice : ethPrice // WETH = ETH price
              
              const newToken = {
                symbol: symbol,
                name: symbol === 'USDC' ? 'USD Coin' : 'Wrapped Ethereum',
                balance: balance.toFixed(decimals === 6 ? 2 : 6),
                icon: symbol === 'USDC' ? '💵' : '⟠',
                usdValue: (balance * usdPrice).toFixed(2),
                shieldable: true,
                shielded: false
              }
              
              tokens.push(newToken)
              
              console.log(`✅ ${symbol} Balance:`, balance)
              console.log(`   Added ${symbol} token (at $${usdPrice}):`, newToken)
            }
          }
        } catch (err) {
          console.warn(`Failed to fetch ${symbol}:`, err)
        }
      }

      // 3. Get ALL Transactions - Fetch in batches to get complete data
      console.log('🔍 Fetching ALL transactions...')
      setLoadingProgress('Fetching transaction history...')
      
      let allTransactions = []
      let page = 1
      const pageSize = 10000 // Max allowed by Etherscan
      let hasMore = true
      
      // Fetch all transactions in batches
      while (hasMore && page <= 10) { // Limit to 100k txs (10 pages)
        const txUrl = `${baseUrl}?chainid=${chainId}&module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=${page}&offset=${pageSize}&sort=asc&apikey=${ETHERSCAN_API}`
        
        try {
          const txRes = await fetch(txUrl)
          
          if (!txRes.ok) {
            console.error(`HTTP Error on page ${page}:`, txRes.status)
            hasMore = false
            continue
          }
          
          const txText = await txRes.text()
          let txData
          
          try {
            txData = JSON.parse(txText)
          } catch (parseErr) {
            console.error('JSON Parse Error on page', page, ':', parseErr)
            hasMore = false
            continue
          }
          
          if (txData.status === '1' && txData.result && Array.isArray(txData.result) && txData.result.length > 0) {
            allTransactions = allTransactions.concat(txData.result)
            setLoadingProgress(`Fetched ${allTransactions.length.toLocaleString()} transactions...`)
            console.log(`✅ Fetched page ${page}: ${txData.result.length} transactions (Total: ${allTransactions.length})`)
            
            if (txData.result.length < pageSize) {
              hasMore = false // Last page
            } else {
              page++
              // Add small delay to avoid rate limiting
              await new Promise(resolve => setTimeout(resolve, 200))
            }
          } else {
            console.log(`No more data on page ${page}`, txData)
            hasMore = false
          }
        } catch (err) {
          console.error('Error fetching transactions page', page, ':', err)
          hasMore = false
        }
      }
      
      console.log(`✅ Total transactions fetched: ${allTransactions.length}`)
      setLoadingProgress('Calculating analytics...')
      
      // Calculate accurate analytics
      let totalGasUsed = 0
      let totalEthSent = 0
      let totalEthReceived = 0
      const addressInteractions = {}
      const recentTransactions = []
      
      allTransactions.forEach((tx, index) => {
        const value = parseInt(tx.value || '0') / 1e18
        const gasUsed = parseInt(tx.gasUsed || '0')
        const gasPrice = parseInt(tx.gasPrice || '0')
        const gasCost = (gasUsed * gasPrice) / 1e18
        const isReceive = tx.to?.toLowerCase() === address.toLowerCase()
        const isSend = tx.from?.toLowerCase() === address.toLowerCase()
        const otherAddress = isReceive ? tx.from : tx.to
        
        // Only count gas for outgoing transactions (sender pays gas)
        if (isSend) {
          totalGasUsed += gasCost
        }
        
        // Calculate sent and received
        if (isReceive && value > 0) {
          totalEthReceived += value
        }
        if (isSend && value > 0) {
          totalEthSent += value
        }
        
        // Track address interactions
        if (otherAddress) {
          if (!addressInteractions[otherAddress]) {
            addressInteractions[otherAddress] = {
              address: otherAddress,
              sent: 0,
              received: 0,
              count: 0
            }
          }
          addressInteractions[otherAddress].count++
          
          if (isReceive) {
            addressInteractions[otherAddress].sent += value
          }
          if (isSend) {
            addressInteractions[otherAddress].received += value
          }
        }
        
        // Store recent 20 transactions (from the end, most recent)
        if (index >= allTransactions.length - 20) {
          recentTransactions.push({
            hash: tx.hash,
            type: isReceive ? 'Receive' : 'Send',
            amount: value.toFixed(6),
            from: tx.from,
            to: tx.to,
            time: formatTime(parseInt(tx.timeStamp)),
            timestamp: parseInt(tx.timeStamp),
            status: tx.isError === '0' ? 'Success' : 'Failed',
            icon: isReceive ? '📥' : '📤',
            gasCost: gasCost.toFixed(6),
            blockNumber: tx.blockNumber
          })
        }
      })
      
      // Reverse to show most recent first
      const transactions = recentTransactions.reverse()
      
      // Get account age (first transaction)
      const firstTxTimestamp = allTransactions.length > 0 ? parseInt(allTransactions[0].timeStamp) : null
      const accountAge = firstTxTimestamp ? Math.floor((Date.now() / 1000 - firstTxTimestamp) / 86400) : 0
      
      // Get top interacted addresses
      const topAddresses = Object.values(addressInteractions)
        .sort((a, b) => b.count - a.count)
        .slice(0, 10)
      
      console.log('📊 Analytics Summary:')
      console.log(`  Total Transactions: ${allTransactions.length}`)
      console.log(`  Account Age: ${accountAge} days`)
      console.log(`  Total Gas Spent: ${totalGasUsed.toFixed(6)} ETH`)
      console.log(`  Total Sent: ${totalEthSent.toFixed(6)} ETH`)
      console.log(`  Total Received: ${totalEthReceived.toFixed(6)} ETH`)
      console.log(`  Net Change: ${(totalEthReceived - totalEthSent).toFixed(6)} ETH`)
      console.log(`  Unique Addresses: ${Object.keys(addressInteractions).length}`)

      // Calculate totals - ONLY count shieldable tokens (ETH, USDC, WETH)
      console.log('💰 Calculating totals...')
      console.log('   All tokens in array:', tokens.length)
      tokens.forEach((t, i) => {
        console.log(`   [${i}] ${t.symbol}: balance=${t.balance}, usdValue=${t.usdValue}, shieldable=${t.shieldable}`)
      })
      
      const totalUsd = tokens
        .filter(t => t.shieldable) // Only ETH, USDC, WETH
        .reduce((sum, t) => {
          const val = parseFloat(t.usdValue || 0)
          console.log(`   → Adding ${t.symbol} $${t.usdValue} to total`)
          return sum + val
        }, 0)
      const shieldableCount = tokens.filter(t => t.shieldable).length
      
      console.log(`   ✅ Total USD calculated: $${totalUsd.toFixed(2)} from ${shieldableCount} tokens`)

      console.log('📊 Final Wallet Data:')
      console.log(`  Total Tokens Found: ${tokens.length}`)
      console.log(`  Shieldable Tokens: ${shieldableCount}`)
      console.log(`  Total USD (Fluton tokens only): $${totalUsd.toFixed(2)}`)
      console.log(`  ETH Balance: ${ethBalance.toFixed(6)} ETH`)
      tokens.forEach(t => {
        console.log(`  - ${t.symbol}: ${t.balance} (${t.shieldable ? 'SHIELDABLE' : 'NOT SHIELDABLE'}) = $${t.usdValue}`)
      })

      const result = {
        address: address,
        chain: selectedChain,
        ethBalance: ethBalance.toFixed(6),
        usdBalance: totalUsd.toFixed(2),
        tokens: tokens.filter(t => t.shieldable), // Only Fluton supported tokens: ETH, USDC, WETH
        transactions: transactions,
        
        // Analytics data
        analytics: {
          totalTransactions: allTransactions.length,
          accountAgeDays: accountAge,
          totalGasSpent: totalGasUsed.toFixed(6),
          totalEthSent: totalEthSent.toFixed(6),
          totalEthReceived: totalEthReceived.toFixed(6),
          netChange: (totalEthReceived - totalEthSent).toFixed(6),
          uniqueAddresses: Object.keys(addressInteractions).length,
          topAddresses: topAddresses
        },
        
        privacyScore: shieldableCount > 0 ? 45 : 85,
        riskLevel: shieldableCount > 2 ? 'High' : shieldableCount > 0 ? 'Medium' : 'Low'
      }

      console.log('✅ Analysis complete:', result)
      clearTimeout(timeoutId)
      setWalletData(result)
      setLoading(false)
      setLoadingProgress('')

    } catch (err) {
      console.error('❌ Error:', err)
      console.error('Error stack:', err.stack)
      clearTimeout(timeoutId)
      setError(`Failed to analyze wallet: ${err.message}. Please try again.`)
      setLoading(false)
      setLoadingProgress('')
      setWalletData(null)
    }
  }

  const formatTime = (timestamp) => {
    const diff = Math.floor(Date.now() / 1000) - timestamp
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
  }

  const handleShield = () => {
    window.open(FLUTON_APP_URL, '_blank')
  }

  const unshieldedTokens = walletData?.tokens.filter(t => t.shieldable && !t.shielded) || []
  const shieldedTokens = walletData?.tokens.filter(t => t.shieldable && t.shielded) || []
  // Don't show other tokens - only Fluton supported tokens

  return (
    <div style={styles.container}>
      <style>{keyframes}</style>
      
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>💼 Wallet Analyzer</h1>
        <div style={styles.chainSelector}>
          <button 
            onClick={() => setSelectedChain('ethereum')}
            style={{...styles.chainBtn, ...(selectedChain === 'ethereum' ? styles.chainBtnActive : {})}}>
            ⟠ Ethereum
          </button>
          <button 
            onClick={() => setSelectedChain('arbitrum')}
            style={{...styles.chainBtn, ...(selectedChain === 'arbitrum' ? styles.chainBtnActive : {})}}>
            🔷 Arbitrum
          </button>
        </div>
      </div>

      <div style={styles.content}>
        {/* Input Card */}
        <div style={styles.inputCard}>
          <label style={styles.label}>🔍 Enter Wallet Address</label>
          <div style={styles.inputRow}>
            <input
              type="text"
              placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
              value={address}
              onChange={(e) => setAddress(e.target.value.trim())}
              onKeyPress={(e) => e.key === 'Enter' && analyzeWallet()}
              style={styles.input}
            />
            <button onClick={analyzeWallet} disabled={loading} style={styles.btn}>
              {loading ? <><span style={styles.spinner}></span> Analyzing...</> : '🔍 Analyze'}
            </button>
          </div>
          {error && <div style={styles.error}>{error}</div>}
        </div>

        {/* Loading State */}
        {loading && (
          <div style={styles.loadingCard}>
            <div style={styles.loadingSpinner}></div>
            <div style={styles.loadingText}>
              <div style={styles.loadingTitle}>Analyzing Wallet...</div>
              <div style={styles.loadingSubtitle}>{loadingProgress || `Fetching from ${selectedChain} blockchain`}</div>
              <div style={{ marginTop: 16, fontSize: 11, color: '#87918C' }}>
                This may take a few seconds...
              </div>
            </div>
          </div>
        )}

        {/* Error or No Data State */}
        {!loading && !walletData && !error && (
          <div style={styles.section}>
            <div style={{ textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>💼</div>
              <div style={{ color: '#00D99A', fontSize: 20, marginBottom: 12, fontWeight: 700 }}>
                Ready to Analyze
              </div>
              <div style={{ color: '#94D2BD', fontSize: 14 }}>
                Enter a wallet address above to get started
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {walletData && !loading && (
          <div style={styles.results}>
            {/* Overview Card */}
            <div style={styles.overviewCard}>
              <div style={styles.overviewHeader}>
                <div>
                  <div style={styles.addressLabel}>📍 Wallet Address</div>
                  <div style={styles.addressValue}>
                    {walletData.address.slice(0, 10)}...{walletData.address.slice(-8)}
                  </div>
                </div>
                <div style={styles.chainBadge}>
                  {selectedChain === 'ethereum' ? '⟠ Ethereum' : '🔷 Arbitrum'}
                </div>
              </div>
              
              <div style={styles.balanceSection}>
                <div style={styles.balanceCard}>
                  <div style={styles.balanceIcon}>💰</div>
                  <div style={styles.balanceLabel}>Total Balance</div>
                  <div style={styles.balanceValue}>${walletData.usdBalance}</div>
                </div>
                <div style={styles.balanceCard}>
                  <div style={styles.balanceIcon}>⟠</div>
                  <div style={styles.balanceLabel}>ETH Balance</div>
                  <div style={styles.balanceValue}>{walletData.ethBalance} ETH</div>
                </div>
              </div>

              <div style={styles.statsRow}>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>🔒</div>
                  <div style={styles.statLabel}>Privacy Score</div>
                  <div style={{
                    ...styles.statValue, 
                    color: walletData.privacyScore > 70 ? '#00D99A' : 
                           walletData.privacyScore > 40 ? '#FFD60A' : '#FF006E'
                  }}>
                    {walletData.privacyScore}/100
                  </div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>⚠️</div>
                  <div style={styles.statLabel}>Risk Level</div>
                  <div style={{
                    ...styles.statValue, 
                    color: walletData.riskLevel === 'Low' ? '#00D99A' : 
                           walletData.riskLevel === 'Medium' ? '#FFD60A' : '#FF006E'
                  }}>
                    {walletData.riskLevel}
                  </div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>🪙</div>
                  <div style={styles.statLabel}>Tokens</div>
                  <div style={styles.statValue}>{walletData.tokens.length}</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>📅</div>
                  <div style={styles.statLabel}>Account Age</div>
                  <div style={styles.statValue}>
                    {walletData.analytics?.accountAgeDays || 0} days
                  </div>
                </div>
              </div>
            </div>

            {/* Unshielded Tokens */}
            {unshieldedTokens.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionHeader}>
                  <h3 style={styles.sectionTitle}>⚡ Unshielded Tokens (Fluton Supported)</h3>
                  <div style={styles.sectionBadge}>{unshieldedTokens.length} tokens</div>
                </div>
                <div style={styles.tokenGrid}>
                  {unshieldedTokens.map((token, i) => (
                    <div key={i} style={{...styles.tokenCard, animationDelay: `${i * 0.1}s`}}>
                      <div style={styles.tokenIcon}>{token.icon}</div>
                      <div style={styles.tokenHeader}>
                        <div style={styles.tokenSymbol}>{token.symbol}</div>
                        <button style={styles.shieldBtn} onClick={handleShield}>
                          🛡️ Shield
                        </button>
                      </div>
                      <div style={styles.tokenBalance}>{token.balance}</div>
                      <div style={styles.tokenUsd}>${token.usdValue}</div>
                      <div style={styles.tokenWarning}>⚠️ Not Protected</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Shielded Tokens */}
            {shieldedTokens.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionHeader}>
                  <h3 style={styles.sectionTitle}>🛡️ Shielded Tokens</h3>
                  <div style={{...styles.sectionBadge, background: '#00D99A', color: '#001219'}}>
                    {shieldedTokens.length} protected
                  </div>
                </div>
                <div style={styles.tokenGrid}>
                  {shieldedTokens.map((token, i) => (
                    <div key={i} style={{...styles.tokenCardShielded, animationDelay: `${i * 0.1}s`}}>
                      <div style={styles.shieldedBadge}>🛡️ PROTECTED</div>
                      <div style={styles.tokenIcon}>{token.icon}</div>
                      <div style={styles.tokenSymbol}>{token.symbol}</div>
                      <div style={styles.tokenBalance}>{token.balance}</div>
                      <div style={styles.tokenUsd}>${token.usdValue}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transactions */}
            {walletData.transactions.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionHeader}>
                  <h3 style={styles.sectionTitle}>📜 Recent Transactions</h3>
                  <div style={styles.sectionBadge}>
                    {walletData.analytics.totalTransactions.toLocaleString()} total
                  </div>
                </div>
                <div style={styles.txList}>
                  {walletData.transactions.map((tx, i) => (
                    <div key={i} style={{...styles.txRow, animationDelay: `${i * 0.03}s`}}>
                      <div style={styles.txIcon}>{tx.icon}</div>
                      <div style={styles.txDetails}>
                        <div style={styles.txType}>{tx.type}</div>
                        <div style={styles.txHash}>
                          {tx.hash.slice(0, 10)}...{tx.hash.slice(-8)}
                        </div>
                      </div>
                      <div style={styles.txAddresses}>
                        <div style={styles.txAddressLabel}>From:</div>
                        <div style={styles.txAddress}>
                          {tx.from.slice(0, 6)}...{tx.from.slice(-4)}
                        </div>
                        <div style={styles.txAddressLabel}>To:</div>
                        <div style={styles.txAddress}>
                          {tx.to.slice(0, 6)}...{tx.to.slice(-4)}
                        </div>
                      </div>
                      <div style={styles.txAmountCol}>
                        <div style={styles.txAmount}>{tx.amount} ETH</div>
                        <div style={styles.txGas}>Gas: {tx.gasCost} ETH</div>
                      </div>
                      <div style={styles.txTimeCol}>
                        <div style={styles.txTime}>{tx.time}</div>
                        <div style={styles.txBlock}>Block {parseInt(tx.blockNumber).toLocaleString()}</div>
                      </div>
                      <div style={styles.txStatus}>
                        {tx.status === 'Success' ? '✓' : '✗'} {tx.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}



            {/* No Tokens Found */}
            {walletData.tokens.length === 0 && (
              <div style={styles.section}>
                <div style={{ textAlign: 'center', padding: 40 }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                  <div style={{ color: '#94D2BD', fontSize: 16, marginBottom: 8 }}>
                    No tokens found in this wallet
                  </div>
                  <div style={{ color: '#87918C', fontSize: 13 }}>
                    This wallet has no ETH, USDC, or WETH balance on {selectedChain}
                  </div>
                </div>
              </div>
            )}

            {/* CTA Card */}
            <div style={styles.ctaCard}>
              <div style={styles.ctaIcon}>🛡️</div>
              <div style={styles.ctaContent}>
                <h3 style={styles.ctaTitle}>Protect Your Assets with Fluton Protocol</h3>
                <p style={styles.ctaText}>
                  Shield your ETH, WETH, and USDC for enhanced privacy. Fluton Protocol supports both Ethereum and Arbitrum networks.
                </p>
                <button style={styles.ctaBtn} onClick={handleShield}>
                  Open Fluton App →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const keyframes = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  @keyframes glow {
    0%, 100% { 
      box-shadow: 0 0 20px rgba(0, 217, 154, 0.3), 0 0 40px rgba(0, 217, 154, 0.1); 
    }
    50% { 
      box-shadow: 0 0 30px rgba(0, 217, 154, 0.6), 0 0 60px rgba(0, 217, 154, 0.2); 
    }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }
`

const styles = {
  container: { 
    minHeight: '100vh', 
    background: 'linear-gradient(135deg, #001219 0%, #005F73 100%)', 
    padding: 20, 
    fontFamily: 'Orbitron,sans-serif' 
  },
  header: { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    flexWrap: 'wrap', 
    gap: 15, 
    marginBottom: 30, 
    padding: 20, 
    background: 'rgba(0,23,31,0.95)', 
    borderRadius: 16, 
    border: '2px solid rgba(0,217,154,0.3)', 
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)', 
    animation: 'fadeInUp 0.5s ease' 
  },
  backBtn: { 
    background: 'rgba(0,217,154,0.1)', 
    color: '#00D99A', 
    border: '2px solid #00D99A', 
    padding: '12px 24px', 
    borderRadius: 10, 
    cursor: 'pointer', 
    fontFamily: 'Orbitron,sans-serif', 
    fontSize: 14, 
    fontWeight: 700, 
    transition: 'all 0.3s' 
  },
  title: { 
    color: '#00D99A', 
    fontSize: 32, 
    margin: 0, 
    flex: 1, 
    textShadow: '0 0 20px rgba(0,217,154,0.5)' 
  },
  chainSelector: { display: 'flex', gap: 10 },
  chainBtn: { 
    padding: '10px 20px', 
    background: 'rgba(0,217,154,0.1)', 
    border: '2px solid rgba(0,217,154,0.3)', 
    borderRadius: 10, 
    color: '#94D2BD', 
    fontSize: 14, 
    cursor: 'pointer', 
    fontFamily: 'Orbitron,sans-serif', 
    fontWeight: 700, 
    transition: 'all 0.3s' 
  },
  chainBtnActive: { 
    background: '#00D99A', 
    border: '2px solid #00D99A', 
    color: '#001219', 
    boxShadow: '0 0 20px rgba(0,217,154,0.4)' 
  },
  content: { maxWidth: 1400, margin: '0 auto' },
  inputCard: { 
    background: 'rgba(0,23,31,0.95)', 
    borderRadius: 16, 
    padding: 32, 
    border: '2px solid rgba(0,217,154,0.3)', 
    marginBottom: 30, 
    animation: 'fadeInUp 0.6s ease', 
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)' 
  },
  label: { 
    display: 'block', 
    color: '#00D99A', 
    fontSize: 16, 
    marginBottom: 16, 
    fontWeight: 700, 
    letterSpacing: 1 
  },
  inputRow: { display: 'flex', gap: 15, flexWrap: 'wrap' },
  input: { 
    flex: 1, 
    minWidth: 300, 
    padding: 18, 
    background: 'rgba(0,217,154,0.05)', 
    border: '2px solid rgba(0,217,154,0.3)', 
    borderRadius: 12, 
    color: '#00D99A', 
    fontSize: 16, 
    fontFamily: 'monospace', 
    transition: 'all 0.3s' 
  },
  btn: { 
    padding: '18px 36px', 
    background: 'linear-gradient(135deg, #00D99A 0%, #18FFB0 100%)', 
    color: '#001219', 
    border: 'none', 
    borderRadius: 12, 
    fontSize: 16, 
    fontWeight: 900, 
    cursor: 'pointer', 
    fontFamily: 'Orbitron,sans-serif', 
    whiteSpace: 'nowrap', 
    transition: 'all 0.3s', 
    boxShadow: '0 4px 20px rgba(0,217,154,0.3)', 
    display: 'flex', 
    alignItems: 'center', 
    gap: 8 
  },
  spinner: { 
    width: 16, 
    height: 16, 
    border: '2px solid #001219', 
    borderTopColor: 'transparent', 
    borderRadius: '50%', 
    animation: 'spin 0.6s linear infinite', 
    display: 'inline-block' 
  },
  error: { 
    marginTop: 12, 
    padding: 12, 
    background: 'rgba(255,0,110,0.1)', 
    border: '1px solid #FF006E', 
    borderRadius: 8, 
    color: '#FF006E', 
    fontSize: 14 
  },
  loadingCard: { 
    background: 'rgba(0,23,31,0.95)', 
    borderRadius: 16, 
    padding: 60, 
    border: '2px solid rgba(0,217,154,0.3)', 
    textAlign: 'center', 
    animation: 'fadeInUp 0.5s ease' 
  },
  loadingSpinner: { 
    width: 60, 
    height: 60, 
    border: '4px solid rgba(0,217,154,0.2)', 
    borderTopColor: '#00D99A', 
    borderRadius: '50%', 
    margin: '0 auto 24px', 
    animation: 'spin 1s linear infinite' 
  },
  loadingText: {},
  loadingTitle: { color: '#00D99A', fontSize: 20, fontWeight: 700, marginBottom: 8 },
  loadingSubtitle: { color: '#94D2BD', fontSize: 14, animation: 'pulse 1.5s infinite' },
  results: { display: 'flex', flexDirection: 'column', gap: 24 },
  overviewCard: { 
    background: 'linear-gradient(135deg, rgba(0,217,154,0.15) 0%, rgba(0,217,154,0.05) 100%)', 
    borderRadius: 20, 
    padding: 32, 
    border: '2px solid #00D99A', 
    boxShadow: '0 8px 32px rgba(0,217,154,0.2)', 
    animation: 'fadeInUp 0.5s ease, glow 3s infinite' 
  },
  overviewHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 32, 
    flexWrap: 'wrap', 
    gap: 20 
  },
  addressLabel: { 
    color: '#94D2BD', 
    fontSize: 12, 
    marginBottom: 8, 
    letterSpacing: 1, 
    fontWeight: 600 
  },
  addressValue: { 
    color: '#00D99A', 
    fontSize: 18, 
    fontFamily: 'monospace', 
    fontWeight: 700, 
    textShadow: '0 0 10px rgba(0,217,154,0.5)' 
  },
  chainBadge: { 
    padding: '8px 20px', 
    background: '#00D99A', 
    color: '#001219', 
    borderRadius: 10, 
    fontSize: 12, 
    fontWeight: 900, 
    letterSpacing: 1, 
    boxShadow: '0 4px 15px rgba(0,217,154,0.3)' 
  },
  balanceSection: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
    gap: 24, 
    marginBottom: 32 
  },
  balanceCard: { 
    background: 'rgba(0,0,0,0.3)', 
    borderRadius: 16, 
    padding: 24, 
    textAlign: 'center', 
    border: '1px solid rgba(0,217,154,0.2)' 
  },
  balanceIcon: { fontSize: 32, marginBottom: 12 },
  balanceLabel: { 
    color: '#94D2BD', 
    fontSize: 12, 
    marginBottom: 12, 
    letterSpacing: 1, 
    fontWeight: 600 
  },
  balanceValue: { 
    color: '#00D99A', 
    fontSize: 28, 
    fontWeight: 900, 
    textShadow: '0 0 15px rgba(0,217,154,0.5)' 
  },
  statsRow: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
    gap: 20 
  },
  statCard: { 
    background: 'rgba(0,0,0,0.3)', 
    borderRadius: 12, 
    padding: 20, 
    textAlign: 'center', 
    border: '1px solid rgba(0,217,154,0.2)' 
  },
  statIcon: { fontSize: 28, marginBottom: 10 },
  statLabel: { 
    color: '#94D2BD', 
    fontSize: 11, 
    marginBottom: 10, 
    letterSpacing: 1, 
    fontWeight: 600 
  },
  statValue: { 
    fontSize: 24, 
    fontWeight: 900, 
    textShadow: '0 0 10px currentColor' 
  },
  section: { 
    background: 'linear-gradient(135deg, rgba(0,23,31,0.98) 0%, rgba(0,23,31,0.95) 100%)', 
    borderRadius: 20, 
    padding: 32, 
    border: '2px solid rgba(0,217,154,0.3)', 
    animation: 'fadeInUp 0.7s ease', 
    boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
    position: 'relative',
    overflow: 'hidden'
  },
  sectionHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 24, 
    flexWrap: 'wrap', 
    gap: 15 
  },
  sectionTitle: { 
    color: '#00D99A', 
    fontSize: 22, 
    fontWeight: 900, 
    letterSpacing: 1.5, 
    margin: 0,
    textShadow: '0 0 20px rgba(0,217,154,0.4)'
  },
  sectionBadge: { 
    padding: '6px 16px', 
    background: 'rgba(0,217,154,0.2)', 
    color: '#00D99A', 
    borderRadius: 8, 
    fontSize: 12, 
    fontWeight: 900, 
    letterSpacing: 1 
  },
  tokenGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
    gap: 20 
  },
  tokenCard: { 
    background: 'rgba(255,0,110,0.1)', 
    border: '2px solid rgba(255,0,110,0.3)', 
    borderRadius: 14, 
    padding: 20, 
    animation: 'fadeInUp 0.5s ease', 
    transition: 'all 0.3s' 
  },
  tokenCardShielded: { 
    background: 'linear-gradient(135deg, rgba(0,217,154,0.15), rgba(0,217,154,0.05))', 
    border: '2px solid #00D99A', 
    borderRadius: 14, 
    padding: 20, 
    animation: 'fadeInUp 0.5s ease', 
    position: 'relative', 
    transition: 'all 0.3s' 
  },
  tokenIcon: { fontSize: 32, marginBottom: 12, textAlign: 'center' },
  shieldedBadge: { 
    position: 'absolute', 
    top: 10, 
    right: 10, 
    padding: '4px 10px', 
    background: '#00D99A', 
    color: '#001219', 
    borderRadius: 6, 
    fontSize: 10, 
    fontWeight: 900, 
    letterSpacing: 0.5, 
    boxShadow: '0 2px 8px rgba(0,217,154,0.3)' 
  },
  tokenHeader: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  tokenSymbol: { 
    color: '#00D99A', 
    fontSize: 18, 
    fontWeight: 900, 
    letterSpacing: 1 
  },
  shieldBtn: { 
    padding: '6px 14px', 
    background: 'linear-gradient(135deg, #00D99A, #18FFB0)', 
    border: 'none', 
    color: '#001219', 
    borderRadius: 8, 
    fontSize: 11, 
    cursor: 'pointer', 
    fontFamily: 'Orbitron,sans-serif', 
    fontWeight: 900, 
    transition: 'all 0.3s', 
    boxShadow: '0 2px 10px rgba(0,217,154,0.3)' 
  },
  tokenBalance: { 
    color: '#FFF', 
    fontSize: 20, 
    fontWeight: 700, 
    marginBottom: 8, 
    textAlign: 'center' 
  },
  tokenUsd: { 
    color: '#FFD60A', 
    fontSize: 16, 
    fontWeight: 700, 
    textAlign: 'center' 
  },
  tokenWarning: { 
    marginTop: 12, 
    padding: '6px', 
    background: 'rgba(255,0,110,0.2)', 
    borderRadius: 6, 
    fontSize: 11, 
    color: '#FF006E', 
    textAlign: 'center', 
    fontWeight: 700 
  },
  tokenList: { display: 'flex', flexDirection: 'column', gap: 12 },
  tokenRow: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: 16, 
    padding: 18, 
    background: 'rgba(0,217,154,0.05)', 
    borderRadius: 12, 
    animation: 'fadeInUp 0.4s ease', 
    transition: 'all 0.3s' 
  },
  tokenRowIcon: { fontSize: 28, flexShrink: 0 },
  tokenInfo: { flex: 1, display: 'flex', gap: 20, alignItems: 'center' },
  tokenSymbolSmall: { 
    color: '#00D99A', 
    fontSize: 16, 
    fontWeight: 700, 
    minWidth: 80, 
    letterSpacing: 1 
  },
  tokenBalanceSmall: { color: '#FFF', fontSize: 15 },
  tokenUsdSmall: { 
    color: '#FFD60A', 
    fontSize: 16, 
    fontWeight: 700, 
    marginLeft: 'auto' 
  },
  txList: { display: 'flex', flexDirection: 'column', gap: 12 },
  txRow: { 
    display: 'grid', 
    gridTemplateColumns: '50px 1fr 2fr 1fr 150px 120px', 
    gap: 15, 
    padding: 20, 
    background: 'rgba(0,217,154,0.05)', 
    borderRadius: 12, 
    alignItems: 'center', 
    animation: 'fadeInUp 0.4s ease', 
    transition: 'all 0.3s',
    border: '1px solid rgba(0,217,154,0.1)'
  },
  txIcon: { fontSize: 24, textAlign: 'center' },
  txDetails: { display: 'flex', flexDirection: 'column', gap: 4 },
  txType: { 
    color: '#00D99A', 
    fontSize: 14, 
    fontWeight: 700, 
    letterSpacing: 0.5 
  },
  txHash: { color: '#94D2BD', fontSize: 11, fontFamily: 'monospace' },
  txAddresses: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    gap: '4px 8px',
    fontSize: 11,
    alignItems: 'center'
  },
  txAddressLabel: { color: '#87918C', fontWeight: 600 },
  txAddress: { color: '#00D99A', fontFamily: 'monospace', fontSize: 11 },
  txAmountCol: { display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' },
  txAmount: { color: '#FFF', fontSize: 14, fontWeight: 700 },
  txGas: { color: '#FFD60A', fontSize: 11 },
  txTimeCol: { display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' },
  txTime: { color: '#94D2BD', fontSize: 12 },
  txBlock: { color: '#87918C', fontSize: 10 },
  txStatus: { 
    color: '#00D99A', 
    fontSize: 12, 
    fontWeight: 700, 
    textAlign: 'right' 
  },
  
  // Analytics Styles
  analyticsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 20
  },
  analyticsCard: {
    background: 'linear-gradient(135deg, rgba(0,217,154,0.12) 0%, rgba(0,217,154,0.05) 100%)',
    border: '2px solid rgba(0,217,154,0.4)',
    borderRadius: 16,
    padding: 28,
    textAlign: 'center',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    animation: 'scaleIn 0.6s ease',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer'
  },
  analyticsIcon: {
    fontSize: 42,
    marginBottom: 14,
    filter: 'drop-shadow(0 0 10px rgba(0,217,154,0.5))',
    animation: 'pulse 3s ease-in-out infinite'
  },
  analyticsLabel: {
    color: '#94D2BD',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.5,
    marginBottom: 12,
    textTransform: 'uppercase'
  },
  analyticsValue: {
    color: '#00D99A',
    fontSize: 26,
    fontWeight: 900,
    marginBottom: 8,
    textShadow: '0 0 15px rgba(0,217,154,0.6)',
    letterSpacing: 0.5
  },
  analyticsSubtext: {
    color: '#87918C',
    fontSize: 12,
    fontWeight: 600
  },
  
  // Top Addresses Styles
  addressList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  addressCard: {
    display: 'grid',
    gridTemplateColumns: '60px 1fr 1fr 100px',
    gap: 20,
    padding: 20,
    background: 'rgba(0,217,154,0.05)',
    border: '1px solid rgba(0,217,154,0.2)',
    borderRadius: 12,
    alignItems: 'center',
    animation: 'fadeInUp 0.4s ease',
    transition: 'all 0.3s'
  },
  addressRank: {
    fontSize: 24,
    fontWeight: 900,
    color: '#00D99A',
    textAlign: 'center',
    textShadow: '0 0 10px rgba(0,217,154,0.4)'
  },
  addressInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  addressHash: {
    color: '#00D99A',
    fontSize: 14,
    fontWeight: 700,
    fontFamily: 'monospace',
    letterSpacing: 0.5
  },
  addressStats: {
    display: 'flex',
    gap: 12,
    fontSize: 11
  },
  addressStat: {
    color: '#94D2BD',
    fontWeight: 600
  },
  addressAmounts: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    fontSize: 12
  },
  addressSent: {
    color: '#FF8800'
  },
  addressReceived: {
    color: '#00D99A'
  },
  addressViewBtn: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #00D99A, #18FFB0)',
    color: '#001219',
    border: 'none',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 900,
    cursor: 'pointer',
    fontFamily: 'Orbitron,sans-serif',
    transition: 'all 0.3s',
    boxShadow: '0 2px 10px rgba(0,217,154,0.3)'
  },
  ctaCard: { 
    background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', 
    borderRadius: 20, 
    padding: 40, 
    border: '2px solid #00D99A', 
    display: 'flex', 
    gap: 30, 
    alignItems: 'center', 
    animation: 'fadeInUp 0.7s ease, glow 3s infinite', 
    flexWrap: 'wrap' 
  },
  ctaIcon: { fontSize: 64, flexShrink: 0 },
  ctaContent: { flex: 1 },
  ctaTitle: { 
    color: '#00D99A', 
    fontSize: 24, 
    fontWeight: 900, 
    marginBottom: 12, 
    textShadow: '0 0 15px rgba(0,217,154,0.5)' 
  },
  ctaText: { 
    color: '#94D2BD', 
    fontSize: 14, 
    lineHeight: 1.8, 
    marginBottom: 20 
  },
  ctaBtn: { 
    padding: '14px 32px', 
    background: 'linear-gradient(135deg, #00D99A, #18FFB0)', 
    color: '#001219', 
    border: 'none', 
    borderRadius: 12, 
    fontSize: 16, 
    fontWeight: 900, 
    cursor: 'pointer', 
    fontFamily: 'Orbitron,sans-serif', 
    transition: 'all 0.3s', 
    boxShadow: '0 4px 20px rgba(0,217,154,0.4)' 
  }
}
