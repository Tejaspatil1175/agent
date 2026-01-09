import { Link } from 'react-router-dom'
import { useGoogleLogin } from '@react-oauth/google'
import { useAuthStore } from '../store/authStore'
import { authAPI } from '../services/api'
import { web3Service } from '../services/web3'
import toast from 'react-hot-toast'
import { Wallet, LogOut, User } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const { user, isAuthenticated, walletAddress, setUser, setToken, setWalletAddress, logout } = useAuthStore()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const response = await authAPI.googleLogin(tokenResponse.access_token)
        setUser(response.data.user)
        setToken(response.data.token)
        localStorage.setItem('token', response.data.token)
        toast.success('Successfully logged in!')
      } catch (error) {
        console.error('Login error:', error)
        toast.error('Login failed. Please try again.')
      }
    },
    onError: () => {
      toast.error('Login failed. Please try again.')
    }
  })

  const handleConnectWallet = async () => {
    setIsConnecting(true)
    try {
      const address = await web3Service.connectWallet()
      setWalletAddress(address)
      toast.success('Wallet connected successfully!')
    } catch (error) {
      console.error('Wallet connection error:', error)
      toast.error('Failed to connect wallet. Please install MetaMask.')
    } finally {
      setIsConnecting(false)
    }
  }

  const handleLogout = () => {
    logout()
    localStorage.removeItem('token')
    toast.success('Logged out successfully')
  }

  return (
    <nav className="bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
                <span className="text-white font-bold text-lg">AP</span>
              </div>
              <span className="text-gray-900 font-bold text-xl group-hover:text-blue-600 transition-colors">AgentPay</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-lg transition-all duration-200 font-medium">
                  Dashboard
                </Link>
                <Link to="/paywall" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-lg transition-all duration-200 font-medium">
                  Paywall
                </Link>
                <Link to="/agent" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-lg transition-all duration-200 font-medium">
                  AI Agents
                </Link>
                <Link to="/escrow" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-lg transition-all duration-200 font-medium">
                  Escrow
                </Link>
                <Link to="/invoice" className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-lg transition-all duration-200 font-medium">
                  Invoices
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {!isAuthenticated ? (
              <button
                onClick={handleGoogleLogin}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center space-x-2 shadow-sm hover:shadow-md"
              >
                <User size={18} />
                <span>Sign in</span>
              </button>
            ) : (
              <>
                {!walletAddress ? (
                  <button
                    onClick={handleConnectWallet}
                    disabled={isConnecting}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                  >
                    <Wallet size={18} />
                    <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
                  </button>
                ) : (
                  <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-lg">
                    <Wallet size={18} className="text-blue-600" />
                    <span className="text-gray-900 font-mono text-sm font-medium">
                      {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                    </span>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="bg-gray-100 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-gray-700 hover:text-red-600 px-4 py-2.5 rounded-lg transition-all duration-300 flex items-center space-x-2 font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
