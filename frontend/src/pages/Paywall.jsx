import { useState, useEffect } from 'react'
import { paywallAPI } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { web3Service } from '../services/web3'
import toast from 'react-hot-toast'
import { Plus, Copy, ExternalLink, DollarSign, Trash2, CreditCard } from 'lucide-react'

function Paywall() {
  const { walletAddress } = useAuthStore()
  const [paywalls, setPaywalls] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    contentUrl: ''
  })

  useEffect(() => {
    loadPaywalls()
  }, [])

  const loadPaywalls = async () => {
    try {
      const response = await paywallAPI.getAll()
      setPaywalls(response.data)
    } catch (error) {
      console.error('Error loading paywalls:', error)
    }
  }

  const handleCreatePaywall = async (e) => {
    e.preventDefault()
    if (!walletAddress) {
      toast.error('Please connect your wallet first')
      return
    }

    setLoading(true)
    try {
      const response = await paywallAPI.create({
        ...formData,
        walletAddress
      })
      toast.success('Paywall created successfully!')
      setShowCreateModal(false)
      setFormData({ title: '', description: '', price: '', contentUrl: '' })
      loadPaywalls()
    } catch (error) {
      console.error('Error creating paywall:', error)
      toast.error('Failed to create paywall')
    } finally {
      setLoading(false)
    }
  }

  const copyPaywallLink = (id) => {
    const link = `${window.location.origin}/paywall/${id}`
    navigator.clipboard.writeText(link)
    toast.success('Link copied to clipboard!')
  }

  const handleDeletePaywall = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this paywall? This action cannot be undone.')
    
    if (!confirmed) return

    try {
      await paywallAPI.delete(id)
      toast.success('Paywall deleted successfully!')
      loadPaywalls()
    } catch (error) {
      console.error('Error deleting paywall:', error)
      toast.error('Failed to delete paywall')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Payment Gateways</h1>
          <p className="text-white opacity-80">
            Create paywalls and monetize your content with MNEE
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Create Paywall</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paywalls.map((paywall) => (
          <PaywallCard
            key={paywall._id}
            paywall={paywall}
            onCopyLink={copyPaywallLink}
            onDelete={handleDeletePaywall}
          />
        ))}
      </div>

      {paywalls.length === 0 && (
        <div className="glass-effect rounded-xl p-12 text-center">
          <DollarSign size={64} className="mx-auto text-white mb-4 opacity-50" />
          <p className="text-white text-xl mb-2">No paywalls yet</p>
          <p className="text-white opacity-60">Create your first paywall to start accepting MNEE payments</p>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Create New Paywall</h2>
            <form onSubmit={handleCreatePaywall} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Price (MNEE)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Content URL</label>
                <input
                  type="url"
                  value={formData.contentUrl}
                  onChange={(e) => setFormData({ ...formData, contentUrl: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://example.com/content"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Paywall'}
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

function PaywallCard({ paywall, onCopyLink, onDelete }) {
  return (
    <div className="rounded-2xl p-7 card-hover bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-200">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 bg-blue-100 rounded-lg">
          <CreditCard className="text-blue-600" size={22} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">{paywall.title}</h3>
      </div>
      <p className="text-gray-700 text-base mb-4 font-medium">{paywall.description}</p>
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl font-bold text-blue-600">{paywall.price} MNEE</span>
        <span className="text-gray-500 text-sm">{paywall.purchases || 0} purchases</span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onCopyLink(paywall._id)}
          className="flex-1 bg-white bg-opacity-20 text-white py-2 rounded-lg hover:bg-opacity-30 transition flex items-center justify-center space-x-2"
        >
          <Copy size={16} />
          <span>Copy Link</span>
        </button>
        <button
          onClick={() => window.open(paywall.contentUrl, '_blank')}
          className="bg-white bg-opacity-20 text-white p-2 rounded-lg hover:bg-opacity-30 transition"
          title="View Content"
        >
          <ExternalLink size={16} />
        </button>
        <button
          onClick={() => onDelete(paywall._id)}
          className="bg-red-500 bg-opacity-20 text-red-300 p-2 rounded-lg hover:bg-opacity-30 transition"
          title="Delete Paywall"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  )
}

export default Paywall
