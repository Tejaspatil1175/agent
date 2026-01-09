import { useState, useEffect } from 'react'
import { agentAPI } from '../services/api'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'
import { Bot, Play, Pause, Plus, Activity } from 'lucide-react'

function Agent() {
  const { walletAddress } = useAuthStore()
  const [agents, setAgents] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    spendingLimit: '',
    rules: ''
  })

  useEffect(() => {
    loadAgents()
  }, [])

  const loadAgents = async () => {
    try {
      const response = await agentAPI.getAll()
      setAgents(response.data)
    } catch (error) {
      console.error('Error loading agents:', error)
    }
  }

  const handleCreateAgent = async (e) => {
    e.preventDefault()
    if (!walletAddress) {
      toast.error('Please connect your wallet first')
      return
    }

    setLoading(true)
    try {
      await agentAPI.create({
        ...formData,
        walletAddress
      })
      toast.success('AI Agent created successfully!')
      setShowCreateModal(false)
      setFormData({ name: '', description: '', spendingLimit: '', rules: '' })
      loadAgents()
    } catch (error) {
      console.error('Error creating agent:', error)
      toast.error('Failed to create agent')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">AI Payment Agents</h1>
          <p className="text-white opacity-80">
            Deploy autonomous agents to handle MNEE transactions
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Create Agent</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <AgentCard key={agent._id} agent={agent} onReload={loadAgents} />
        ))}
      </div>

      {agents.length === 0 && (
        <div className="glass-effect rounded-xl p-12 text-center">
          <Bot size={64} className="mx-auto text-white mb-4 opacity-50" />
          <p className="text-white text-xl mb-2">No agents yet</p>
          <p className="text-white opacity-60">Create your first AI agent to automate payments</p>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Create AI Agent</h2>
            <form onSubmit={handleCreateAgent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Agent Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Payment Bot"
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
                  placeholder="Handles automated payments for services"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Spending Limit (MNEE)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.spendingLimit}
                  onChange={(e) => setFormData({ ...formData, spendingLimit: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="100"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Payment Rules</label>
                <textarea
                  value={formData.rules}
                  onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="Approve payments under 10 MNEE automatically"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Agent'}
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

function AgentCard({ agent, onReload }) {
  const [isActive, setIsActive] = useState(agent.isActive)

  const toggleAgent = async () => {
    try {
      setIsActive(!isActive)
      toast.success(`Agent ${!isActive ? 'activated' : 'paused'}`)
      onReload()
    } catch (error) {
      console.error('Error toggling agent:', error)
      toast.error('Failed to toggle agent')
      setIsActive(!isActive)
    }
  }

  return (
    <div className="rounded-2xl p-7 card-hover bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-200">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Bot className="text-purple-600" size={22} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-500'} text-white font-semibold shadow-sm ml-2`}>
            {isActive ? 'Active' : 'Paused'}
          </span>
        </div>
      </div>
      <p className="text-gray-700 text-base mb-4 font-medium">{agent.description}</p>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Spending Limit</span>
          <span className="text-gray-900 font-semibold">{agent.spendingLimit} MNEE</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Transactions</span>
          <span className="text-gray-900 font-semibold">{agent.transactionCount || 0}</span>
        </div>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={toggleAgent}
          className="flex-1 bg-white bg-opacity-20 text-white py-2 rounded-lg hover:bg-opacity-30 transition flex items-center justify-center space-x-2"
        >
          {isActive ? <Pause size={16} /> : <Play size={16} />}
          <span>{isActive ? 'Pause' : 'Activate'}</span>
        </button>
        <button
          className="bg-white bg-opacity-20 text-white p-2 rounded-lg hover:bg-opacity-30 transition"
          title="View Activity"
        >
          <Activity size={16} />
        </button>
      </div>
    </div>
  )
}

export default Agent
