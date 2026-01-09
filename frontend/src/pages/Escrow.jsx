import { useState, useEffect } from 'react'
import { escrowAPI } from '../services/api'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'
import { Shield, Plus, Check, X } from 'lucide-react'

function Escrow() {
  const { walletAddress } = useAuthStore()
  const [escrows, setEscrows] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    amount: '',
    recipient: '',
    conditions: ''
  })

  useEffect(() => {
    loadEscrows()
  }, [])

  const loadEscrows = async () => {
    try {
      const response = await escrowAPI.getAll()
      setEscrows(response.data)
    } catch (error) {
      console.error('Error loading escrows:', error)
    }
  }

  const handleCreateEscrow = async (e) => {
    e.preventDefault()
    if (!walletAddress) {
      toast.error('Please connect your wallet first')
      return
    }

    setLoading(true)
    try {
      await escrowAPI.create({
        ...formData,
        sender: walletAddress
      })
      toast.success('Escrow created successfully!')
      setShowCreateModal(false)
      setFormData({ title: '', description: '', amount: '', recipient: '', conditions: '' })
      loadEscrows()
    } catch (error) {
      console.error('Error creating escrow:', error)
      toast.error('Failed to create escrow')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Smart Escrow</h1>
          <p className="text-white opacity-80">
            Secure multi-party transactions with automated release conditions
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Create Escrow</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {escrows.map((escrow) => (
          <EscrowCard key={escrow._id} escrow={escrow} onReload={loadEscrows} />
        ))}
      </div>

      {escrows.length === 0 && (
        <div className="glass-effect rounded-xl p-12 text-center">
          <Shield size={64} className="mx-auto text-white mb-4 opacity-50" />
          <p className="text-white text-xl mb-2">No escrows yet</p>
          <p className="text-white opacity-60">Create your first escrow contract for secure transactions</p>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Create Escrow</h2>
            <form onSubmit={handleCreateEscrow} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Freelance Project Payment"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="Payment for website development"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount (MNEE)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="1000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Recipient Address</label>
                <input
                  type="text"
                  value={formData.recipient}
                  onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="0x..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Release Conditions</label>
                <textarea
                  value={formData.conditions}
                  onChange={(e) => setFormData({ ...formData, conditions: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="Release on project completion and approval"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Escrow'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function EscrowCard({ escrow, onReload }) {
  const [processing, setProcessing] = useState(false)

  const handleRelease = async () => {
    setProcessing(true)
    try {
      await escrowAPI.release(escrow._id)
      toast.success('Funds released successfully!')
      onReload()
    } catch (error) {
      console.error('Error releasing funds:', error)
      toast.error('Failed to release funds')
    } finally {
      setProcessing(false)
    }
  }

  const handleRefund = async () => {
    setProcessing(true)
    try {
      await escrowAPI.refund(escrow._id)
      toast.success('Funds refunded successfully!')
      onReload()
    } catch (error) {
      console.error('Error refunding:', error)
      toast.error('Failed to refund')
    } finally {
      setProcessing(false)
    }
  }

  const getStatusColor = () => {
    switch (escrow.status) {
      case 'active': return 'bg-blue-500'
      case 'released': return 'bg-green-500'
      case 'refunded': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="rounded-2xl p-7 card-hover bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-200">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="text-blue-600" size={22} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">{escrow.title}</h3>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor()} text-white font-semibold shadow-sm`}>
            {escrow.status}
          </span>
        </div>
      </div>
      <p className="text-gray-700 text-base mb-4 font-medium">{escrow.description}</p>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Amount</span>
          <span className="text-gray-900 font-semibold">{escrow.amount} MNEE</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Recipient</span>
          <span className="text-gray-700 font-mono text-xs">
            {escrow.recipient.slice(0, 6)}...{escrow.recipient.slice(-4)}
          </span>
        </div>
      </div>

      {escrow.status === 'active' && (
        <div className="flex space-x-2">
          <button
            onClick={handleRelease}
            disabled={processing}
            className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Check size={16} />
            <span>Release</span>
          </button>
          <button
            onClick={handleRefund}
            disabled={processing}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <X size={16} />
            <span>Refund</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default Escrow
