import { Link } from 'react-router-dom'
import { Bot, CreditCard, Shield, FileText, Zap, Users, Check, Sparkles, TrendingUp } from 'lucide-react'

function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              <div className="inline-flex items-center bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-blue-600 mr-2 animate-pulse"></div>
                <span className="text-blue-700 text-sm font-semibold">MNEE Hackathon 2025</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                Payment Systems,
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Reimagined
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
                Create stunning, brand-compliant payment solutions in minutes — not hours. 
                Focus on creativity, we handle the rest.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link 
                  to="/dashboard"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-lg text-center"
                >
                  Start Creating
                </Link>
                <button
                  className="bg-white border-2 border-gray-200 text-gray-900 px-8 py-4 rounded-lg font-semibold text-base hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 text-center"
                >
                  How It Works
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">70+</div>
                  <div className="text-sm text-gray-500 font-medium">AI Commands</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">15+</div>
                  <div className="text-sm text-gray-500 font-medium">Payment Types</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">1M+</div>
                  <div className="text-sm text-gray-500 font-medium">Transactions</div>
                </div>
              </div>
            </div>

            {/* Right Preview */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-4 text-gray-400 text-sm font-medium">AgentPay Editor</span>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-gray-900 font-bold text-sm">Compliant</div>
                          <div className="text-green-600 text-xs font-medium">Brand Safe ✓</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                      <h3 className="text-white text-lg font-bold mb-1">Your Ad Preview</h3>
                      <p className="text-blue-100 text-sm mb-4">Real-time processing</p>
                      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-white text-sm font-medium">Balance</span>
                          <span className="text-white font-bold">$1,234.56</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm border border-gray-600 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">AI Suggestion</div>
                        <div className="text-purple-300 text-xs">Applied ✓</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Build
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features that make programmable money accessible to everyone
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Bot size={28} />}
              title="AI Agent Payments"
              description="Deploy autonomous AI agents that can request, approve, and process MNEE payments for services and data."
              gradient="from-blue-500 to-cyan-500"
            />
            <FeatureCard
              icon={<CreditCard size={28} />}
              title="Creator Commerce"
              description="Build paywalls, accept payments, and monetize content instantly with MNEE stablecoin."
              gradient="from-purple-500 to-pink-500"
            />
            <FeatureCard
              icon={<Shield size={28} />}
              title="Smart Escrow"
              description="Create secure multi-party escrow contracts with automated release conditions."
              gradient="from-green-500 to-emerald-500"
            />
            <FeatureCard
              icon={<FileText size={28} />}
              title="Automated Invoicing"
              description="Generate and track invoices with programmable payment schedules and reminders."
              gradient="from-orange-500 to-red-500"
            />
            <FeatureCard
              icon={<Zap size={28} />}
              title="Instant Settlements"
              description="Near-instant payment settlements on Ethereum with USD-backed stability."
              gradient="from-yellow-500 to-orange-500"
            />
            <FeatureCard
              icon={<Users size={28} />}
              title="Multi-Signature Treasury"
              description="Manage team funds with customizable approval workflows and spending limits."
              gradient="from-indigo-500 to-purple-500"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-6">
              <span className="text-white text-sm font-semibold">Powered by MNEE Stablecoin</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Built on Rock-Solid Infrastructure
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              MNEE is a USD-backed stablecoin on Ethereum designed for programmable money. 
              Stable, transparent, and accessible to everyone.
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="text-left">
                  <p className="text-blue-200 text-sm mb-2 font-medium">Smart Contract Address</p>
                  <p className="text-white font-mono text-base font-semibold">
                    0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF
                  </p>
                </div>
                <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-sm">
                  View on Etherscan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Win the Hackathon?
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Join developers building the next generation of programmable money applications. 
            $50,000 in prizes waiting for innovative solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link 
              to="/dashboard"
              className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold text-base hover:bg-blue-700 transition-all duration-300 inline-flex items-center gap-2 shadow-sm hover:shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              Start Building Now
            </Link>
            <a 
              href="https://mnee.io"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-gray-200 text-gray-900 px-10 py-4 rounded-lg font-semibold text-base hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 inline-block"
            >
              Learn More
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-2">$50K</div>
              <div className="text-sm text-gray-500 font-medium">Prize Pool</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-2">945</div>
              <div className="text-sm text-gray-500 font-medium">Participants</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-2">5</div>
              <div className="text-sm text-gray-500 font-medium">Days Left</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-2">3</div>
              <div className="text-sm text-gray-500 font-medium">Categories</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description, gradient }) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${gradient} rounded-lg mb-4 shadow-sm`}>
        <div className="text-white">{icon}</div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
    </div>
  )
}

export default Home
