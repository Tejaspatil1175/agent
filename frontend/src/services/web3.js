import { ethers } from 'ethers'

const MNEE_CONTRACT_ADDRESS = import.meta.env.VITE_MNEE_CONTRACT_ADDRESS

const MNEE_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transferFrom(address from, address to, uint256 amount) returns (bool)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)'
]

export class Web3Service {
  constructor() {
    this.provider = null
    this.signer = null
    this.contract = null
  }

  async connectWallet() {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed')
    }

    try {
      this.provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      })
      
      this.signer = await this.provider.getSigner()
      this.contract = new ethers.Contract(
        MNEE_CONTRACT_ADDRESS,
        MNEE_ABI,
        this.signer
      )

      return accounts[0]
    } catch (error) {
      console.error('Error connecting wallet:', error)
      throw error
    }
  }

  async getConnectedWallet() {
    if (!window.ethereum) {
      return null
    }

    try {
      const accounts = await window.ethereum.request({ 
        method: 'eth_accounts' 
      })
      return accounts[0] || null
    } catch (error) {
      console.error('Error getting connected wallet:', error)
      return null
    }
  }

  async transferTokens(to, amount) {
    if (!this.contract) {
      await this.connectWallet()
    }

    try {
      const amountInWei = ethers.parseUnits(amount.toString(), 18)
      const tx = await this.contract.transfer(to, amountInWei)
      await tx.wait()
      return tx.hash
    } catch (error) {
      console.error('Error transferring tokens:', error)
      throw error
    }
  }

  async getBalance(address) {
    if (!this.contract) {
      await this.connectWallet()
    }

    try {
      const balance = await this.contract.balanceOf(address)
      return ethers.formatUnits(balance, 18)
    } catch (error) {
      console.error('Error getting balance:', error)
      throw error
    }
  }

  async transfer(to, amount) {
    if (!this.contract) {
      await this.connectWallet()
    }

    try {
      const amountInWei = ethers.parseUnits(amount.toString(), 18)
      const tx = await this.contract.transfer(to, amountInWei)
      await tx.wait()
      return tx.hash
    } catch (error) {
      console.error('Error transferring tokens:', error)
      throw error
    }
  }

  async approve(spender, amount) {
    if (!this.contract) {
      await this.connectWallet()
    }

    try {
      const amountInWei = ethers.parseUnits(amount.toString(), 18)
      const tx = await this.contract.approve(spender, amountInWei)
      await tx.wait()
      return tx.hash
    } catch (error) {
      console.error('Error approving tokens:', error)
      throw error
    }
  }

  async getAllowance(owner, spender) {
    if (!this.contract) {
      await this.connectWallet()
    }

    try {
      const allowance = await this.contract.allowance(owner, spender)
      return ethers.formatUnits(allowance, 18)
    } catch (error) {
      console.error('Error getting allowance:', error)
      throw error
    }
  }

  async getTransactionHistory(address) {
    if (!this.provider) {
      await this.connectWallet()
    }

    try {
      const transferFilter = this.contract.filters.Transfer(address, null)
      const receiveFilter = this.contract.filters.Transfer(null, address)
      
      const sentLogs = await this.contract.queryFilter(transferFilter)
      const receivedLogs = await this.contract.queryFilter(receiveFilter)
      
      const allLogs = [...sentLogs, ...receivedLogs]
      
      const transactions = await Promise.all(
        allLogs.map(async (log) => {
          const block = await log.getBlock()
          return {
            hash: log.transactionHash,
            from: log.args[0],
            to: log.args[1],
            amount: ethers.formatUnits(log.args[2], 18),
            timestamp: new Date(block.timestamp * 1000),
            type: log.args[0].toLowerCase() === address.toLowerCase() ? 'sent' : 'received'
          }
        })
      )

      return transactions.sort((a, b) => b.timestamp - a.timestamp)
    } catch (error) {
      console.error('Error getting transaction history:', error)
      throw error
    }
  }

  listenToTransfers(callback) {
    if (!this.contract) {
      throw new Error('Contract not initialized')
    }

    this.contract.on('Transfer', (from, to, amount, event) => {
      callback({
        from,
        to,
        amount: ethers.formatUnits(amount, 18),
        hash: event.log.transactionHash
      })
    })
  }

  removeListeners() {
    if (this.contract) {
      this.contract.removeAllListeners()
    }
  }
}

export const web3Service = new Web3Service()
