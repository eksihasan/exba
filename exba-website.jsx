import React, { useState } from 'react';
import { Menu, X, Users, TrendingUp, Shield, DollarSign, Truck, ChevronRight, Check, Lock } from 'lucide-react';

export default function EXBAWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    storeLink: '',
    revenueCategory: ''
  });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://formspree.io/f/xanypqdk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          storeLink: formData.storeLink,
          revenueCategory: formData.revenueCategory,
          _subject: 'New EXBA Membership Application',
          _replyto: formData.email
        })
      });

      if (response.ok) {
        setFormStatus({ 
          type: 'success', 
          message: 'Thank you! Your application has been submitted. We will review it and get back to you shortly.' 
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          storeLink: '',
          revenueCategory: ''
        });
        setTimeout(() => {
          setShowForm(false);
          setFormStatus({ type: '', message: '' });
        }, 3000);
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      setFormStatus({ 
        type: 'error', 
        message: 'There was an error submitting your application. Please try again or email us directly at membership@exba.org' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Application Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Membership Application</h3>
                <button 
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              {formStatus.message && (
                <div className={`mb-6 p-4 rounded-lg ${
                  formStatus.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {formStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amazon Store Link *
                  </label>
                  <input
                    type="url"
                    name="storeLink"
                    value={formData.storeLink}
                    onChange={handleInputChange}
                    required
                    placeholder="https://www.amazon.com/sp?seller=..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Annual Revenue Category *
                  </label>
                  <select
                    name="revenueCategory"
                    value={formData.revenueCategory}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select revenue range</option>
                    <option value="1-5">$1M - $5M</option>
                    <option value="5-25">$5M - $25M</option>
                    <option value="25-50">$25M - $50M</option>
                    <option value="50-100">$50M - $100M</option>
                  </select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
                  <Lock className="text-blue-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <p className="text-sm text-blue-900">
                    <strong>Privacy Guarantee:</strong> Your information will never be shared with any third parties. 
                    We use this data solely for membership verification and will keep it strictly confidential.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-600">EXBA</h1>
                <p className="text-xs text-gray-600">Ecomm Business Association</p>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#about" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">About</a>
                <a href="#benefits" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Benefits</a>
                <a href="#membership" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Membership</a>
                <a href="#community" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Community</a>
                <button 
                  onClick={() => setShowForm(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                >
                  Apply Now
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">About</a>
              <a href="#benefits" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">Benefits</a>
              <a href="#membership" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">Membership</a>
              <a href="#community" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">Community</a>
              <button 
                onClick={() => setShowForm(true)}
                className="block w-full text-left px-3 py-2 bg-blue-600 text-white rounded"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-5xl font-bold mb-6">Unite the Power of Ecommerce Sellers</h2>
            <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
              EXBA is a non-profit, member-owned trade association for Amazon and ecommerce sellers. 
              We deliver collective bargaining power, transparent benchmarks, and vendor-neutral collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowForm(true)}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center justify-center"
              >
                Become a Member <ChevronRight className="ml-2" size={20} />
              </button>
              <a href="#about" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">Non-Profit</div>
              <p className="text-gray-600">501(c)(6) Trade Association</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">$1M - $100M</div>
              <p className="text-gray-600">Member Revenue Range</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-600">Vendor Neutral</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section id="about" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">The Challenge Facing Sellers Today</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              For over two years, a core group of successful Amazon sellers has been meeting regularly. 
              A consistent pattern emerged: sellers lack leverage, structure, and reliable benchmarks.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">The Problem</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-red-500 mt-1">✗</div>
                  <p className="ml-3 text-gray-700">Sellers negotiate with tools and vendors individually, limiting bargaining power</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-red-500 mt-1">✗</div>
                  <p className="ml-3 text-gray-700">No reliable, neutral benchmarks exist for ads, operations, or costs</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-red-500 mt-1">✗</div>
                  <p className="ml-3 text-gray-700">Vendor leverage significantly outweighs seller leverage</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-red-500 mt-1">✗</div>
                  <p className="ml-3 text-gray-700">Existing communities lack structure, continuity, and neutrality</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">The EXBA Solution</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">✓</div>
                  <p className="ml-3 text-gray-700"><strong>Collective Bargaining:</strong> Better pricing and terms through group negotiations</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">✓</div>
                  <p className="ml-3 text-gray-700"><strong>Anonymized Benchmarks:</strong> Learn industry standards across ads and operations</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">✓</div>
                  <p className="ml-3 text-gray-700"><strong>Neutral Platform:</strong> Collaborate without conflicts of interest</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">✓</div>
                  <p className="ml-3 text-gray-700"><strong>Community Ownership:</strong> By sellers, for sellers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What EXBA Is/Isn't */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">What EXBA Is & Isn't</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-xl border-2 border-green-200">
              <h4 className="text-2xl font-bold text-green-700 mb-6">EXBA Is ✓</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Check className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A non-profit trade association</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">Membership-based community platform</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">Vendor-neutral organization</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">Collective bargaining & benchmark platform</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">Long-term institutional structure</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-xl border-2 border-red-200">
              <h4 className="text-2xl font-bold text-red-700 mb-6">EXBA Is Not ✗</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <X className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A SaaS or technology company</span>
                </li>
                <li className="flex items-start">
                  <X className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A reseller or affiliate platform</span>
                </li>
                <li className="flex items-start">
                  <X className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A commission-based organization</span>
                </li>
                <li className="flex items-start">
                  <X className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A mastermind or coaching group</span>
                </li>
                <li className="flex items-start">
                  <X className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-800">A personal brand or profit-sharing structure</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">Member Value</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Join a community of Amazon sellers with $1M-$100M in annual revenue and unlock immediate value
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Group Pricing</h4>
              <p className="text-gray-600">Negotiated rates with SaaS and service providers reduce operational costs</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Shipping Rates</h4>
              <p className="text-gray-600">Collective negotiation for better shipping rates with major carriers</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Industry Benchmarks</h4>
              <p className="text-gray-600">Anonymized ads and operations data to compare your performance</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Peer Network</h4>
              <p className="text-gray-600">Connect with experienced sellers doing $1M-$100M annually</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Vetted Vendors</h4>
              <p className="text-gray-600">Direct access to trusted, community-approved service providers</p>
            </div>
          </div>

          <div className="mt-12 bg-white p-8 rounded-xl shadow-sm">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">Immediate & Strategic Value</h4>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-bold text-lg text-gray-900 mb-4">Immediate Value</h5>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Group-negotiated pricing with SaaS and service providers</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Collective shipping rate negotiations with carriers</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Reduced operational and tooling costs</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Direct access to vetted vendors</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-bold text-lg text-gray-900 mb-4">Strategic Value</h5>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Anonymized ads and operations benchmarks</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Peer-level knowledge exchange with top sellers</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Working groups on ads, logistics, finance, and tooling</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">Early access to community-led initiatives</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">A Non-Profit Built By Sellers, For Sellers</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              EXBA is a 501(c)(6) non-profit trade association that emerged from a core group of Amazon and 
              ecommerce sellers with annual revenues ranging from $1M to $100M who have been meeting regularly for over two years.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 font-bold text-xl">
                501(c)(6)
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Non-Profit Status</h4>
              <p className="text-gray-600">
                As a registered non-profit trade association, EXBA operates without profit distribution, 
                ensuring all value flows back to members.
              </p>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 font-bold text-xl">
                $
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">$1M - $100M Sellers</h4>
              <p className="text-gray-600">
                Our community consists of established sellers with proven track records and substantial 
                operations across Amazon and other ecommerce platforms.
              </p>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 font-bold text-xl">
                ∞
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Long-Term Vision</h4>
              <p className="text-gray-600">
                EXBA is not a short-term project—it's a structural response to systemic inefficiencies 
                built for scale and sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">Join EXBA</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            EXBA ensures independence and sustainability through member contributions, 
            removing reliance on vendors and aligning incentives toward long-term value.
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-4 border-blue-600">
            <div className="text-center mb-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Full Membership</h4>
              <div className="flex items-center justify-center gap-2">
                <span className="text-5xl font-bold text-blue-600">$100</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Affordable for serious sellers, sustainable for long-term growth</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-3">
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Cost savings through collective bargaining</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Shipping rate negotiations</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Full access to industry benchmarks</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Working groups and roundtables</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Early access to community initiatives</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Network with $1M-$100M sellers</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Voting rights in governance decisions</span>
                </div>
                <div className="flex items-start">
                  <Check className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Access to vetted vendor network</span>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-lg mb-8">
              <h5 className="font-bold text-gray-900 mb-3">Eligibility Requirements:</h5>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Active Amazon or ecommerce seller</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Verified business entity</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Agreement to EXBA ethics, data, and governance rules</span>
                </li>
              </ul>
            </div>
            
            <button 
              onClick={() => setShowForm(true)}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition"
            >
              Apply for Membership
            </button>
            
            <p className="text-center text-sm text-gray-600 mt-6">
              Questions? Email us at <a href="mailto:membership@exba.org" className="text-blue-600 hover:underline">membership@exba.org</a>
            </p>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Why EXBA Matters</h3>
          <p className="text-lg text-gray-700 mb-6">
            EXBA is not a short-term project. It is a structural response to systemic inefficiencies 
            faced by ecommerce sellers. By organizing early, transparently, and non-commercially, 
            we create:
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">Leverage</div>
              <p className="text-gray-600">Collective bargaining power shifts the balance in your favor</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">Trust</div>
              <p className="text-gray-600">Non-profit structure ensures no conflicts of interest</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-3">Longevity</div>
              <p className="text-gray-600">Built as an institutional layer for long-term community benefit</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to Join?</h3>
          <p className="text-xl mb-8 text-blue-100">
            Become part of a non-profit community that's reshaping how ecommerce sellers work together. 
            If you're an active Amazon or ecommerce seller with $1M+ in annual revenue, we want to hear from you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button 
              onClick={() => setShowForm(true)}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition text-lg"
            >
              Apply for Membership
            </button>
            <a 
              href="mailto:info@exba.org"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition text-lg"
            >
              Contact Us
            </a>
          </div>
          
          <div className="border-t border-blue-400 pt-8">
            <h4 className="font-bold mb-4">Get in Touch</h4>
            <p className="text-blue-100 mb-2">General Inquiries: <a href="mailto:info@exba.org" className="text-white hover:underline">info@exba.org</a></p>
            <p className="text-blue-100">Membership: <a href="mailto:membership@exba.org" className="text-white hover:underline">membership@exba.org</a></p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">EXBA</h4>
              <p className="text-sm text-slate-400">
                Ecomm Business Association
              </p>
              <p className="text-sm text-slate-400 mt-2">
                A 501(c)(6) non-profit trade association for Amazon and ecommerce sellers
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#about" className="hover:text-white transition">About</a></li>
                <li><a href="#benefits" className="hover:text-white transition">Benefits</a></li>
                <li><a href="#membership" className="hover:text-white transition">Membership</a></li>
                <li><a href="#community" className="hover:text-white transition">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Bylaws</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>© 2026 EXBA - Ecomm Business Association. All rights reserved.</p>
            <p className="mt-2">501(c)(6) Non-Profit Trade Association</p>
          </div>
        </div>
      </footer>
    </div>
  );
}