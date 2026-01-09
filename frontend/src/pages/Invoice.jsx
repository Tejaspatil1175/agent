import { useState, useEffect } from 'react'
import { invoiceAPI } from '../services/api'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'
import { FileText, Plus, Clock, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'

function Invoice() {
  const { walletAddress } = useAuthStore()
  const [invoices, setInvoices] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    client: '',
    clientEmail: '',
    amount: '',
    description: '',
    dueDate: ''
  })

  useEffect(() => {
    loadInvoices()
  }, [])

  const loadInvoices = async () => {
    try {
      const response = await invoiceAPI.getAll()
      setInvoices(response.data)
    } catch (error) {
      console.error('Error loading invoices:', error)
    }
  }

  const handleCreateInvoice = async (e) => {
    e.preventDefault()
    if (!walletAddress) {
      toast.error('Please connect your wallet first')
      return
    }

    setLoading(true)
    try {
      await invoiceAPI.create({
        ...formData,
        walletAddress
      })
      toast.success('Invoice created successfully!')
      setShowCreateModal(false)
      setFormData({ invoiceNumber: '', client: '', clientEmail: '', amount: '', description: '', dueDate: '' })
      loadInvoices()
    } catch (error) {
      console.error('Error creating invoice:', error)
      toast.error('Failed to create invoice')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Automated Invoicing</h1>
          <p className="text-white opacity-80">
            Create and track invoices with MNEE payment integration
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Create Invoice</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {invoices.map((invoice) => (
          <InvoiceCard key={invoice._id} invoice={invoice} onReload={loadInvoices} />
        ))}
      </div>

      {invoices.length === 0 && (
        <div className="glass-effect rounded-xl p-12 text-center">
          <FileText size={64} className="mx-auto text-white mb-4 opacity-50" />
          <p className="text-white text-xl mb-2">No invoices yet</p>
          <p className="text-white opacity-60">Create your first invoice to start tracking payments</p>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">Create Invoice</h2>
            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="INV-001"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Client Name</label>
                <input
                  type="text"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Client Email</label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="john@example.com"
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
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  placeholder="Web development services"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Invoice'}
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

function InvoiceCard({ invoice, onReload }) {
  const [processing, setProcessing] = useState(false)

  const handleMarkPaid = async () => {
    setProcessing(true)
    try {
      await invoiceAPI.markPaid(invoice._id)
      toast.success('Invoice marked as paid!')
      onReload()
    } catch (error) {
      console.error('Error marking invoice as paid:', error)
      toast.error('Failed to update invoice')
    } finally {
      setProcessing(false)
    }
  }

  const isOverdue = new Date(invoice.dueDate) < new Date() && invoice.status === 'pending'

  return (
    <div className="rounded-2xl p-7 card-hover bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-200">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-2 bg-green-100 rounded-lg">
            <FileText className="text-green-600" size={22} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">{invoice.invoiceNumber}</h3>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full ${invoice.status === 'paid' ? 'bg-green-500' : isOverdue ? 'bg-red-500' : 'bg-yellow-500'} text-white font-semibold shadow-sm`}>
          {invoice.status === 'paid' ? 'Paid' : isOverdue ? 'Overdue' : 'Pending'}
        </span>
      </div>
      <p className="text-gray-700 text-base mb-4 font-medium">{invoice.description}</p>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Amount</span>
          <span className="text-gray-900 font-bold text-lg">{invoice.amount} MNEE</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Due Date</span>
          <span className="text-gray-700">
            {format(new Date(invoice.dueDate), 'MMM dd, yyyy')}
          </span>
        </div>
      </div>

      {invoice.status === 'pending' && (
        <button
          onClick={handleMarkPaid}
          disabled={processing}
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <CheckCircle size={16} />
          <span>Mark as Paid</span>
        </button>
      )}
      
      {invoice.status === 'paid' && (
        <div className="flex items-center justify-center space-x-2 text-green-300">
          <CheckCircle size={16} />
          <span className="text-sm font-semibold">Payment Received</span>
        </div>
      )}
    </div>
  )
}

export default Invoice
