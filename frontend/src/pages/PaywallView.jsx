import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { paywallAPI } from '../services/api'
import { web3Service } from '../services/web3'
import toast from 'react-hot-toast'
import { DollarSign, ExternalLink, Loader, CheckCircle, Wallet } from 'lucide-react'

function PaywallView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [paywall, setPaywall] = useState(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [walletAddress, setWalletAddress] = useState(null)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  useEffect(() => {
    loadPaywall()
    checkWalletConnection()
  }, [id])

  const checkWalletConnection = async () => {
    try {
      const address = await web3Service.getConnectedWallet()
      setWalletAddress(address)
    } catch (error) {
      console.log('Wallet not connected')
    }
  }

  const loadPaywall = async () => {
    try {
      const response = await paywallAPI.getById(id)
      setPaywall(response.data)
    } catch (error) {
      console.error('Error loading paywall:', error)
      toast.error('Failed to load paywall')
    } finally {
      setLoading(false)
    }
  }

  const handleConnectWallet = async () => {
    try {
      const address = await web3Service.connectWallet()
      setWalletAddress(address)
      toast.success('Wallet connected!')
    } catch (error) {
      console.error('Error connecting wallet:', error)
      toast.error('Failed to connect wallet')
    }
  }

  const handlePayment = async () => {
    if (!walletAddress) {
      toast.error('Please connect your wallet first')
      return
    }

    setProcessing(true)
    try {
      // Check balance
      const balance = await web3Service.getBalance(walletAddress)
      if (parseFloat(balance) < parseFloat(paywall.price)) {
        toast.error('Insufficient MNEE balance')
        setProcessing(false)
        return
      }

      // Process payment
      toast.loading('Processing payment...', { id: 'payment' })
      const txHash = await web3Service.transferTokens(
        paywall.walletAddress,
        paywall.price
      )

      // Update backend
      await paywallAPI.process(id, { transactionHash: txHash })

      toast.success('Payment successful!', { id: 'payment' })
      setPaymentSuccess(true)

      // Redirect after 3 seconds
      setTimeout(() => {
        window.location.href = paywall.contentUrl
      }, 3000)
    } catch (error) {
      console.error('Payment error:', error)
      toast.error(error.message || 'Payment failed', { id: 'payment' })
    } finally {
      setProcessing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin text-white" size={48} />
      </div>
    )
  }

  if (!paywall) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Paywall Not Found</h2>
          <p className="text-white opacity-80 mb-6">This paywall doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-effect rounded-2xl p-8 max-w-md w-full text-center">
          <CheckCircle className="mx-auto text-green-400 mb-4" size={64} />
          <h2 className="text-3xl font-bold text-white mb-4">Payment Successful!</h2>
          <p className="text-white opacity-80 mb-6">
            Thank you for your purchase. You'll be redirected to your content shortly...
          </p>
          <a
            href={paywall.contentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            <span>Access Content Now</span>
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="glass-effect rounded-2xl p-8 max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full mb-4">
            <DollarSign className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{paywall.title}</h1>
          <p className="text-white opacity-80 text-lg">{paywall.description}</p>
        </div>

        <div className="bg-white bg-opacity-10 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white opacity-80">Price</span>
            <span className="text-3xl font-bold text-purple-300">{paywall.price} MNEE</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white opacity-80">Total Purchases</span>
            <span className="text-white font-semibold">{paywall.purchases || 0}</span>
          </div>
        </div>

        {!walletAddress ? (
          <div className="text-center">
            <p className="text-white opacity-80 mb-4">Connect your wallet to make a payment</p>
            <button
              onClick={handleConnectWallet}
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center space-x-2"
            >
              <Wallet size={24} />
              <span>Connect Wallet</span>
            </button>
          </div>
        ) : (
          <div>
            <div className="bg-white bg-opacity-5 rounded-lg p-4 mb-6">
              <p className="text-white opacity-60 text-sm mb-1">Connected Wallet</p>
              <p className="text-white font-mono text-sm">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </p>
            </div>

            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {processing ? (
                <>
                  <Loader className="animate-spin" size={24} />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <DollarSign size={24} />
                  <span>Pay {paywall.price} MNEE</span>
                </>
              )}
            </button>

            <p className="text-white opacity-60 text-sm text-center mt-4">
              After payment, you'll be redirected to access your content
            </p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-white border-opacity-20">
          <p className="text-white opacity-60 text-sm text-center">
            Powered by MNEE Stablecoin on Ethereum
          </p>
        </div>
      </div>
    </div>
  )
}

export default PaywallView
