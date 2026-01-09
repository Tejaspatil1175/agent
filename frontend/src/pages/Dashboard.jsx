import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { web3Service } from '../services/web3'
import { walletAPI } from '../services/api'
import { ArrowUpRight, ArrowDownLeft, Wallet, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'

function Dashboard() {
  const { user, walletAddress } = useAuthStore()
  const [balance, setBalance] = useState('0')
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalReceived: '0',
    totalSent: '0',
    transactionCount: 0
  })

  useEffect(() => {
    if (walletAddress) {
      loadDashboardData()
    }
  }, [walletAddress])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      const bal = await web3Service.getBalance(walletAddress)
      setBalance(bal)

      const txHistory = await web3Service.getTransactionHistory(walletAddress)
      setTransactions(txHistory.slice(0, 10))

      const totalReceived = txHistory
        .filter(tx => tx.type === 'received')
        .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)
      
      const totalSent = txHistory
        .filter(tx => tx.type === 'sent')
        .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)

      setStats({
        totalReceived: totalReceived.toFixed(2),
        totalSent: totalSent.toFixed(2),
        transactionCount: txHistory.length
      })
    } catch (error) {
      console.error('Error loading dashboard:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (!walletAddress) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="glass-effect rounded-xl p-12 text-center">
          <Wallet size={64} className="mx-auto text-white mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h2>
          <p className="text-white opacity-80 mb-8">
            Please connect your MetaMask wallet to access the dashboard
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="text-white opacity-80">
          Manage your MNEE payments and transactions
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Wallet size={32} />}
          title="MNEE Balance"
          value={`${parseFloat(balance).toFixed(2)} MNEE`}
          color="from-purple-500 to-indigo-600"
        />
        <StatCard
          icon={<ArrowDownLeft size={32} />}
          title="Total Received"
          value={`${stats.totalReceived} MNEE`}
          color="from-green-500 to-emerald-600"
        />
        <StatCard
          icon={<ArrowUpRight size={32} />}
          title="Total Sent"
          value={`${stats.totalSent} MNEE`}
          color="from-red-500 to-pink-600"
        />
        <StatCard
          icon={<TrendingUp size={32} />}
          title="Transactions"
          value={stats.transactionCount.toString()}
          color="from-blue-500 to-cyan-600"
        />
      </div>

      <div className="glass-effect rounded-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Recent Transactions</h2>
          <button
            onClick={loadDashboardData}
            className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="text-white mt-4">Loading transactions...</p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-white opacity-80">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((tx, index) => (
              <TransactionItem key={index} transaction={tx} userAddress={walletAddress} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, title, value, color }) {
  return (
    <div className={`glass-effect rounded-xl p-6 bg-gradient-to-br ${color} bg-opacity-20`}>
      <div className="text-white opacity-80 mb-2">{icon}</div>
      <p className="text-white opacity-80 text-sm mb-1">{title}</p>
      <p className="text-white text-2xl font-bold">{value}</p>
    </div>
  )
}

function TransactionItem({ transaction, userAddress }) {
  const isSent = transaction.type === 'sent'
  
  return (
    <div className="bg-white bg-opacity-10 rounded-lg p-4 flex items-center justify-between hover:bg-opacity-20 transition">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-full ${isSent ? 'bg-red-500' : 'bg-green-500'} bg-opacity-20`}>
          {isSent ? (
            <ArrowUpRight className="text-red-300" size={20} />
          ) : (
            <ArrowDownLeft className="text-green-300" size={20} />
          )}
        </div>
        <div>
          <p className="text-white font-semibold">
            {isSent ? 'Sent' : 'Received'}
          </p>
          <p className="text-white opacity-60 text-sm font-mono">
            {isSent ? `To: ${transaction.to.slice(0, 10)}...` : `From: ${transaction.from.slice(0, 10)}...`}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-lg font-bold ${isSent ? 'text-red-300' : 'text-green-300'}`}>
          {isSent ? '-' : '+'}{parseFloat(transaction.amount).toFixed(2)} MNEE
        </p>
        <p className="text-white opacity-60 text-sm">
          {new Date(transaction.timestamp).toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}

export default Dashboard
