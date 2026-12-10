import TextileChatbot from "./TextileChatbot.jsx";
import TextileScanner from './TextileScanner.jsx';
import { useState, useEffect, useCallback } from 'react'
import './App.css'

const API = 'https://textile-waste-recycling-platform.onrender.com/api'

const emptyStats = {
  totalListings: 0,
  availableListings: 0,
  receivedOffers: 0,
  acceptedOffers: 0
}

const emptyListingForm = {
  title: '',
  description: '',
  category: '',
  quantity: '',
  unit: 'kg',
  location: '',
  expected_price: ''
}

const emptyOfferForm = {
  price: '',
  message: ''
}

const emptyRegisterForm = {
  name: '',
  email: '',
  password: '',
  phone: '',
  role: 'recycler'
}

const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    localStorage.removeItem('user')
    return null
  }
}

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token')

  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {})
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API}${endpoint}`, {
    ...options,
    headers
  })

  let data = {}

  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`)
  }

  return data
}

const formatPrice = (price) => {
  if (price === null || price === undefined || price === '') {
    return 'Not specified'
  }

  const number = Number(price)

  return Number.isFinite(number)
    ? `₹${number.toLocaleString('en-IN')}`
    : `₹${price}`
}

const formatStatus = (status, isHindi) => {
  const value = String(status || 'available').toLowerCase()

  const translations = {
    available: 'उपलब्ध',
    reserved: 'आरक्षित',
    exchanged: 'विनिमय पूरा',
    pending: 'लंबित',
    accepted: 'स्वीकृत',
    rejected: 'अस्वीकृत'
  }

  if (isHindi) return translations[value] || value

  return value.charAt(0).toUpperCase() + value.slice(1)
}

const drawerInputStyle = { width: '100%', marginTop: 7, padding: '12px 14px', border: '1px solid #d6e2da', borderRadius: 10, background: '#fbfdfb', color: '#173f2d', font: 'inherit', boxSizing: 'border-box' }
const passportRowStyle = { display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', padding: '14px 16px', border: '1px solid #e1e9e3', borderRadius: 12, background: '#f8fbf8' }

function App() {
  const [language, setLanguage] = useState('en')
  const isHindi = language === 'hi'

  // Frontend prototype panels: logistics booking and batch traceability
  const [pickupOpen, setPickupOpen] = useState(false)
  const [passportOpen, setPassportOpen] = useState(false)
  const [pickupStep, setPickupStep] = useState(1)
  const [pickupDone, setPickupDone] = useState(false)
  const [pickupForm, setPickupForm] = useState({ source: 'Factory', material: 'Cotton', quantity: '', address: '', date: '', time: '10:00 AM' })

  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)

  const [registerForm, setRegisterForm] = useState(emptyRegisterForm)
  const [registerError, setRegisterError] = useState('')
  const [registerLoading, setRegisterLoading] = useState(false)

  const [savedUser, setSavedUser] = useState(getSavedUser)

  const [activeDashboard, setActiveDashboard] = useState(() => {
    const user = getSavedUser()
    const token = localStorage.getItem('token')

    if (!user || !token) return ''

    const role = String(user.role || '').toLowerCase()

    return ['factory', 'buyer', 'recycler'].includes(role) ? role : ''
  })

  const [dashboardStats, setDashboardStats] = useState(emptyStats)
  const [dashboardLoading, setDashboardLoading] = useState(false)
  const [dashboardError, setDashboardError] = useState('')

  const [receivedOffers, setReceivedOffers] = useState([])
  const [offersLoading, setOffersLoading] = useState(false)
  const [offersError, setOffersError] = useState('')
  const [updatingOfferId, setUpdatingOfferId] = useState(null)

  const [listings, setListings] = useState([])
  const [listingsLoading, setListingsLoading] = useState(false)
  const [listingsError, setListingsError] = useState('')
  const [listingSubmitting, setListingSubmitting] = useState(false)

  const [selectedListing, setSelectedListing] = useState(null)
  const [offerForm, setOfferForm] = useState(emptyOfferForm)
  const [offerSubmitting, setOfferSubmitting] = useState(false)
  const [offerFormError, setOfferFormError] = useState('')

  const [listingForm, setListingForm] = useState(emptyListingForm)

  // ALL UI TRANSLATIONS
  const t = {
    brand: 'TextileLoop AI',

    language: isHindi ? 'हिंदी | EN' : 'हिंदी | EN',
    login: isHindi ? 'लॉगिन' : 'Login',
    register: isHindi ? 'खुद रजिस्टर करें' : 'Register Yourself',
    logout: isHindi ? 'लॉगआउट' : 'Logout',
    welcome: isHindi ? 'स्वागत है' : 'Welcome',
    back: isHindi ? 'वापस जाएँ' : 'Back',

    home: isHindi ? 'होम' : 'Home',
    services: isHindi ? 'सेवाएँ' : 'Services',
    impact: isHindi ? 'प्रभाव' : 'Impact',
    technology: isHindi ? 'AI तकनीक' : 'AI Technology',
    about: isHindi ? 'हमारे बारे में' : 'About',

    eyebrow: isHindi
      ? 'टिकाऊ कपड़ा उद्योग के लिए AI तकनीक'
      : 'AI FOR A SUSTAINABLE TEXTILE FUTURE',

    projectName: isHindi
      ? 'AI आधारित कपड़ा अपशिष्ट पुनर्चक्रण विनिमय प्लेटफॉर्म'
      : 'AI-Based Textile Waste Recycling Exchange Platform',

    heroTitle: isHindi
      ? <>कपड़े के कचरे को<br /><span>एक नया जीवन दें।</span></>
      : <>Give Textile Waste<br />A <span>Second Life.</span></>,

    heroDescription: isHindi
      ? 'AI आधारित विश्लेषण, स्मार्ट रिसाइकलर मिलान और टिकाऊ विनिमय समाधानों के माध्यम से कपड़े के कचरे को उपयोगी संसाधनों में बदलें।'
      : 'Transform textile waste into valuable resources with intelligent waste analysis, smart recycler matching and sustainable exchange solutions.',

    explore: isHindi ? 'प्लेटफॉर्म देखें ↗' : 'Explore Platform ↗',
    discover: isHindi ? 'AI तकनीक जानें' : 'Discover Technology',

    sustainable: isHindi ? 'टिकाऊ विकास' : 'SUSTAINABLE',
    aiPowered: isHindi ? 'AI संचालित' : 'AI POWERED',
    circular: isHindi ? 'चक्रीय अर्थव्यवस्था' : 'CIRCULAR ECONOMY',

    visualCaption: isHindi
      ? 'स्मार्ट कपड़ा विश्लेषण प्रणाली'
      : 'TEXTILE INTELLIGENCE SYSTEM',

    scanning: isHindi ? 'कपड़े का विश्लेषण जारी है' : 'SCANNING MATERIAL',
    aiAnalysis: isHindi ? 'AI विश्लेषण' : 'AI ANALYSIS',
    detected: isHindi ? 'कपड़ा अपशिष्ट मिला' : 'Textile Waste Detected',
    suggested: isHindi ? 'सुझाई गई श्रेणी' : 'Suggested Category',
    fabric: isHindi ? 'कपास / मिश्रित कपड़ा' : 'Cotton / Mixed Fabric',
    potential: isHindi ? 'पुनर्चक्रण की संभावना' : 'Recycling Potential',
    assessment: isHindi ? 'प्रारंभिक AI आकलन' : 'Preliminary AI Assessment',

    howEyebrow: isHindi
      ? 'एक स्मार्ट पुनर्चक्रण प्रणाली'
      : 'A SMARTER RECYCLING ECOSYSTEM',

    howTitle: isHindi ? 'यह कैसे काम करता है' : 'How It Works',

    howDescription: isHindi
      ? 'कपड़े के कचरे को स्मार्ट पुनर्चक्रण समाधानों से जोड़ना।'
      : 'Connecting textile waste with intelligent recycling solutions.',

    identify: isHindi ? '01 / पहचान' : '01 / IDENTIFY',
    connect: isHindi ? '02 / जुड़ाव' : '02 / CONNECT',
    exchange: isHindi ? '03 / विनिमय' : '03 / EXCHANGE',
    track: isHindi ? '04 / निगरानी' : '04 / TRACK',

    aiAnalysisTitle: isHindi ? 'AI अपशिष्ट विश्लेषण' : 'AI Waste Analysis',
    smartRecycling: isHindi ? 'स्मार्ट पुनर्चक्रण' : 'Smart Recycling',
    wasteExchange: isHindi ? 'कचरा विनिमय' : 'Waste Exchange',
    impactDashboard: isHindi ? 'प्रभाव डैशबोर्ड' : 'Sustainability Impact',

    aiAnalysisDesc: isHindi
      ? 'कपड़े की तस्वीर का विश्लेषण करें और उसकी श्रेणी व दिखाई देने वाली स्थिति के बारे में AI सुझाव प्राप्त करें।'
      : 'Analyze textile waste images and get AI-based category and visible condition suggestions.',

    smartRecyclingDesc: isHindi
      ? 'कपड़े की सामग्री खोजें और श्रेणी व स्थान के आधार पर उपयुक्त रिसाइकलर से जुड़ें।'
      : 'Discover textile materials and connect with suitable recyclers based on category and location.',

    exchangeDesc: isHindi
      ? 'ऑफर प्रबंधित करें और कपड़े के कचरे को पुनर्चक्रण के माध्यम से नया जीवन दें।'
      : 'Manage offers and bring textile waste closer to a new life through recycling partnerships.',

    dashboardDesc: isHindi
      ? 'लिस्टिंग, प्राप्त ऑफर और विनिमय गतिविधियों पर नज़र रखें।'
      : 'Track your listings, received offers and exchange activity in a unified dashboard.',

    scannerLink: isHindi ? 'AI स्कैनर देखें ↗' : 'Explore AI Scanner ↗',
    solutionsLink: isHindi ? 'समाधान देखें ↗' : 'Explore Solutions ↗',
    exchangeLink: isHindi ? 'विनिमय जानें ↗' : 'Discover Exchange ↗',
    dashboardLink: isHindi ? 'प्लेटफॉर्म देखें ↗' : 'View Platform ↗',

    techEyebrow: isHindi
      ? 'AI तकनीक और टिकाऊ विकास'
      : 'INTELLIGENCE MEETS SUSTAINABILITY',

    techTitle: isHindi
      ? <>हर कपड़े का<br /><span>एक भविष्य है।</span></>
      : <>Every fabric has<br />a <span>future.</span></>,

    techDescription: isHindi
      ? 'हमारा AI आधारित कपड़ा विश्लेषण दिखाई देने वाली विशेषताओं की पहचान करने और बेहतर पुनर्चक्रण निर्णयों के लिए उपयोगी श्रेणियाँ सुझाने में मदद करता है।'
      : 'Our AI-assisted textile analysis helps identify visible waste characteristics and suggests useful recycling categories to support better decisions.',

    point1: isHindi ? 'तस्वीर आधारित कपड़ा विश्लेषण' : 'Image-based textile analysis',
    point2: isHindi ? 'अपशिष्ट श्रेणी के सुझाव' : 'Suggested waste classification',
    point3: isHindi ? 'स्मार्ट रिसाइकलर मिलान' : 'Smart recycler matching',

    techButton: isHindi ? 'AI तकनीक देखें ↗' : 'Explore AI Technology ↗',

    analyzer: isHindi ? 'टेक्सटाइल AI विश्लेषक' : 'TEXTILELOOP AI ANALYZER',
    preview: isHindi ? 'प्लेटफॉर्म पूर्वावलोकन' : 'PLATFORM PREVIEW',
    aiAssisted: isHindi ? 'AI आधारित विश्लेषण' : 'AI ASSISTED ANALYSIS',
    category: isHindi ? 'सुझाई गई श्रेणी' : 'SUGGESTED CATEGORY',
    textileWaste: isHindi ? 'कपड़ा अपशिष्ट' : 'Textile Waste',
    preliminary: isHindi ? 'प्रारंभिक परिणाम' : 'PRELIMINARY',
    aiSuggestions: isHindi ? 'AI आधारित सुझाव' : 'AI-Based Suggestions',
    recyclingSupport: isHindi ? 'पुनर्चक्रण सहायता' : 'Recycling Support',

    mission: isHindi ? 'हमारा उद्देश्य' : 'OUR PROJECT & MISSION',
        // SEO TEXTILE RECYCLING SECTION

    seoEyebrow: isHindi
      ? 'टिकाऊ कपड़ा उद्योग का भविष्य'
      : 'SUSTAINABLE TEXTILE FUTURE',

    seoTitle: isHindi
      ? 'भारत में कपड़ा अपशिष्ट पुनर्चक्रण'
      : 'Textile Waste Recycling in India',

    seoDescription: isHindi
      ? 'TextileLoop AI एक AI आधारित कपड़ा अपशिष्ट पुनर्चक्रण प्लेटफॉर्म है, जो कपड़ा कारखानों, रिसाइकलर और खरीदारों को जोड़ता है। कपड़े के अपशिष्ट की पहचान करें, उसके पुनः उपयोग के अवसर खोजें और पुनर्चक्रण भागीदारों से जुड़ें।'
      : 'TextileLoop AI is an AI-assisted textile waste recycling platform designed to connect textile factories, recyclers and buyers. Discover textile waste materials, explore fabric reuse opportunities and connect with recycling partners.',

    seoDescription2: isHindi
      ? 'कपास, पॉलिएस्टर और मिश्रित कपड़ों के पुनः उपयोग और पुनर्चक्रण के अवसर खोजें तथा एक टिकाऊ चक्रीय अर्थव्यवस्था को बढ़ावा दें।'
      : 'Explore reuse and recycling opportunities for cotton, polyester and blended fabrics while supporting a sustainable circular economy.',

    seoTag1: isHindi ? 'कपड़ा अपशिष्ट पुनर्चक्रण' : 'Textile Waste Recycling',
    seoTag2: isHindi ? 'कपड़े का पुनः उपयोग' : 'Fabric Reuse',
    seoTag3: isHindi ? 'AI कपड़ा स्कैनर' : 'AI Textile Scanner',
    seoTag4: isHindi ? 'पुनर्चक्रण मार्केटप्लेस' : 'Recycling Marketplace',
    aboutTitle: isHindi
      ? <>कपड़े के कचरे को बदलें<br /><span>भविष्य के संसाधनों में।</span></>
      : <>Turning textile waste into<br /><span>tomorrow's resources.</span></>,

    aboutDescription: isHindi
      ? 'TextileLoop AI एक AI आधारित कपड़ा अपशिष्ट पुनर्चक्रण विनिमय प्लेटफॉर्म है, जो कपड़ा कारखानों, रिसाइकलर और खरीदारों को स्मार्ट विश्लेषण, अपशिष्ट लिस्टिंग और विनिमय प्रबंधन के माध्यम से जोड़ता है।'
      : 'TextileLoop AI is an AI-based textile waste recycling exchange platform designed to connect textile factories, recyclers and buyers through intelligent analysis, waste listings and exchange management.',

    footerTagline: isHindi
      ? 'कपड़े के कचरे को भविष्य के संसाधनों में बदलें।'
      : "Transform Textile Waste into Tomorrow's Resources.",

    footerName: isHindi
      ? 'AI आधारित कपड़ा अपशिष्ट पुनर्चक्रण विनिमय प्लेटफॉर्म'
      : 'AI-Based Textile Waste Recycling Exchange Platform',

    footerEnd: isHindi
      ? 'TextileLoop AI | चक्रीय अर्थव्यवस्था ♻'
      : 'TextileLoop AI | Circular Economy ♻',

    factory: isHindi ? 'फैक्ट्री डैशबोर्ड' : 'Factory Dashboard',
    buyer: isHindi ? 'खरीदार डैशबोर्ड' : 'Buyer Dashboard',
    recycler: isHindi ? 'रीसाइकलर डैशबोर्ड' : 'Recycler Dashboard',

    workspace: isHindi ? 'टेक्सटाइललूप AI कार्यक्षेत्र' : 'TEXTILELOOP AI WORKSPACE',
    userDashboard: isHindi ? 'यूजर डैशबोर्ड' : 'User Dashboard',
    loggedInAs: isHindi ? 'आप लॉगिन हैं:' : 'You are logged in as',
    dashboardWelcome: isHindi
      ? 'आपके TextileLoop AI डैशबोर्ड में आपका स्वागत है।'
      : 'Welcome to your TextileLoop AI dashboard.',

    overview: isHindi ? 'फैक्ट्री का विवरण' : 'Factory Overview',
    totalListings: isHindi ? 'कुल लिस्टिंग' : 'Total Listings',
    availableListings: isHindi ? 'उपलब्ध लिस्टिंग' : 'Available Listings',
    receivedOffers: isHindi ? 'प्राप्त ऑफर' : 'Received Offers',
    acceptedOffers: isHindi ? 'स्वीकृत ऑफर' : 'Accepted Offers',

    createListing: isHindi ? 'कपड़ा अपशिष्ट लिस्टिंग बनाएँ' : 'Create Textile Waste Listing',
    publishWaste: isHindi
      ? 'खरीदारों और रिसाइकलरों के लिए अपना कपड़ा अपशिष्ट प्रकाशित करें।'
      : 'Publish your textile waste for buyers and recyclers.',

    wasteTitle: isHindi ? 'अपशिष्ट का नाम' : 'Waste Title',
    categoryLabel: isHindi ? 'श्रेणी' : 'Category',
    quantity: isHindi ? 'मात्रा' : 'Quantity',
    unit: isHindi ? 'इकाई' : 'Unit',
    location: isHindi ? 'स्थान' : 'Location',
    expectedPrice: isHindi ? 'अपेक्षित कीमत (₹)' : 'Expected Price (₹)',
    description: isHindi ? 'विवरण' : 'Description',
    create: isHindi ? 'लिस्टिंग बनाएँ' : 'Create Listing',
    creating: isHindi ? 'लिस्टिंग बनाई जा रही है...' : 'Creating Listing...',

    myListings: isHindi ? 'मेरी अपशिष्ट लिस्टिंग' : 'My Waste Listings',
    viewListings: isHindi
      ? 'अपनी फैक्ट्री की बनाई गई लिस्टिंग देखें।'
      : 'View textile waste listings created by your factory.',

    refresh: isHindi ? '↻ रीफ्रेश करें' : '↻ Refresh',
    refreshing: isHindi ? 'रीफ्रेश हो रहा है...' : 'Refreshing...',

    availableWaste: isHindi
      ? 'उपलब्ध कपड़ा अपशिष्ट लिस्टिंग'
      : 'Available Textile Waste Listings',

    browseWaste: isHindi
      ? 'फैक्ट्रियों द्वारा प्रकाशित अपशिष्ट सामग्री देखें।'
      : 'Browse waste materials published by factories.',

    sendOffer: isHindi ? 'ऑफर भेजें' : 'Send Offer',
    submitOffer: isHindi ? 'ऑफर जमा करें' : 'Submit Offer',
    submitting: isHindi ? 'ऑफर जमा हो रहा है...' : 'Submitting Offer...',

    offerPrice: isHindi ? 'आपकी ऑफर कीमत (₹)' : 'Your Offer Price (₹)',
    message: isHindi ? 'संदेश' : 'Message',
    cancel: isHindi ? 'रद्द करें' : 'Cancel',

    reviewOffers: isHindi
      ? 'खरीदारों और रिसाइकलरों से मिले ऑफर देखें।'
      : 'Review offers received from buyers and recyclers.',

    accept: isHindi ? '✓ स्वीकार करें' : '✓ Accept',
    reject: isHindi ? '✕ अस्वीकार करें' : '✕ Reject',
    pending: isHindi ? 'लंबित' : 'Pending',
    accepted: isHindi ? 'स्वीकृत' : 'Accepted',
    rejected: isHindi ? 'अस्वीकृत' : 'Rejected',
    available: isHindi ? 'उपलब्ध' : 'Available',

    noListings: isHindi
      ? 'अभी कोई अपशिष्ट लिस्टिंग नहीं है'
      : 'No waste listings created yet',

    noOffers: isHindi
      ? 'अभी कोई ऑफर प्राप्त नहीं हुआ है'
      : 'No offers received yet',

    noExchangeListings: isHindi
      ? 'अभी कोई कपड़ा लिस्टिंग उपलब्ध नहीं है'
      : 'No textile listings available',

    loading: isHindi ? 'लोड हो रहा है...' : 'Loading...',
    loadingStats: isHindi ? 'डैशबोर्ड आँकड़े लोड हो रहे हैं...' : 'Loading dashboard statistics...',
    loadingListings: isHindi ? 'लिस्टिंग लोड हो रही हैं...' : 'Loading textile listings...',
    loadingReceived: isHindi ? 'प्राप्त ऑफर लोड हो रहे हैं...' : 'Loading received offers...',
    loadingYourListings: isHindi ? 'आपकी लिस्टिंग लोड हो रही हैं...' : 'Loading your listings...',

    categoryText: isHindi ? 'श्रेणी:' : 'Category:',
    quantityText: isHindi ? 'मात्रा:' : 'Quantity:',
    locationText: isHindi ? 'स्थान:' : 'Location:',
    offerFrom: isHindi ? 'ऑफर भेजने वाला:' : 'Offer from:',
    priceLabel: isHindi ? 'ऑफर कीमत:' : 'Offer Price:',
    listingId: isHindi ? 'लिस्टिंग आईडी:' : 'Listing ID:',
    listingStatus: isHindi ? 'लिस्टिंग की स्थिति:' : 'Listing Status:',
    expectedPriceText: isHindi ? 'अपेक्षित कीमत:' : 'Expected Price:',
    listingQuantity: isHindi ? 'लिस्टिंग की मात्रा:' : 'Listing quantity:',

    factoryFeatures: isHindi
      ? [
          'कपड़ा अपशिष्ट लिस्टिंग बनाएँ और प्रबंधित करें',
          'प्राप्त ऑफर देखें और जवाब दें',
          'फैक्ट्री लिस्टिंग और ऑफर के आँकड़े देखें'
        ]
      : [
          'Create and manage textile waste listings',
          'View and respond to received offers',
          'Track factory listing and offer statistics'
        ],

    recyclerFeatures: isHindi
      ? [
          'उपलब्ध कपड़ा अपशिष्ट देखें',
          'कपड़ा फैक्ट्रियों को ऑफर भेजें',
          'पुनर्चक्रण सामग्री के अवसर खोजें'
        ]
      : [
          'Browse available textile waste',
          'Submit offers to textile factories',
          'Explore recycling material opportunities'
        ],

    buyerFeatures: isHindi
      ? [
          'उपलब्ध कपड़ा अपशिष्ट लिस्टिंग देखें',
          'फैक्ट्रियों को कीमत के ऑफर भेजें',
          'कपड़ा सामग्री की उपलब्धता देखें'
        ]
      : [
          'Browse available textile waste listings',
          'Submit price offers to factories',
          'Explore textile material availability'
        ],

    dashboardCardFactory: isHindi
      ? 'आपकी फैक्ट्री लिस्टिंग और ऑफर प्रबंधन कार्यक्षेत्र में उपलब्ध।'
      : 'Available through your factory listing and offer management workspace.',

    dashboardCardExchange: isHindi
      ? 'टेक्सटाइल एक्सचेंज लिस्टिंग और ऑफर भेजने के कार्यक्षेत्र में उपलब्ध।'
      : 'Available through the textile exchange listing and offer submission workspace.',

    listingPlaceholder: isHindi ? 'उदाहरण: कॉटन कपड़ा अपशिष्ट' : 'Example: Cotton Fabric Waste',
    selectCategory: isHindi ? 'श्रेणी चुनें' : 'Select Category',
    enterQuantity: isHindi ? 'मात्रा दर्ज करें' : 'Enter quantity',
    cityLocation: isHindi ? 'शहर / फैक्ट्री का स्थान' : 'City / Factory Location',
    optional: isHindi ? 'वैकल्पिक' : 'Optional',
    wasteDescriptionPlaceholder: isHindi
      ? 'कपड़ा अपशिष्ट की स्थिति और सामग्री का विवरण लिखें'
      : 'Describe textile waste condition and material details',

    cotton: isHindi ? 'कपास' : 'Cotton',
    polyester: isHindi ? 'पॉलिएस्टर' : 'Polyester',
    wool: isHindi ? 'ऊन' : 'Wool',
    silk: isHindi ? 'रेशम' : 'Silk',
    mixedFabric: isHindi ? 'मिश्रित कपड़ा' : 'Mixed Fabric',
    other: isHindi ? 'अन्य' : 'Other',

    kilogram: isHindi ? 'किलोग्राम (kg)' : 'Kilogram (kg)',
    ton: isHindi ? 'टन' : 'Ton',
    piece: isHindi ? 'पीस' : 'Piece',

    offerFor: isHindi ? 'के लिए ऑफर:' : 'Offer for:',
    factoryListing: isHindi ? 'फैक्ट्री लिस्टिंग' : 'Factory listing',
    enterOfferPrice: isHindi ? 'अपनी ऑफर कीमत दर्ज करें' : 'Enter your offer price',
    offerMessagePlaceholder: isHindi
      ? 'फैक्ट्री के लिए संदेश लिखें'
      : 'Add a message for the factory',

    offerInfo: isHindi
      ? 'आपकी ऑफर कीमत और संदेश फैक्ट्री को भेजा जाएगा।'
      : 'Your offer price and message will be sent to the factory.',

    offerAcceptedMessage: isHindi
      ? 'यह ऑफर स्वीकार कर लिया गया है।'
      : 'This offer has been accepted.',

    offerRejectedMessage: isHindi
      ? 'यह ऑफर अस्वीकार कर दिया गया है।'
      : 'This offer has been rejected.',

    update: isHindi ? 'अपडेट हो रहा है...' : 'Updating...',
    confirmAccept: isHindi
      ? 'क्या आप वाकई इस ऑफर को स्वीकार करना चाहते हैं?'
      : 'Are you sure you want to accept this offer?',

    confirmReject: isHindi
      ? 'क्या आप वाकई इस ऑफर को अस्वीकार करना चाहते हैं?'
      : 'Are you sure you want to reject this offer?',

    backHome: isHindi ? 'होमपेज पर वापस जाएँ' : 'Back to Homepage',

    loginTitle: isHindi ? 'वापस स्वागत है' : 'Welcome Back',
    loginSubtitle: isHindi ? 'TextileLoop AI में लॉगिन करें' : 'Login to TextileLoop AI',
    email: isHindi ? 'ईमेल पता' : 'Email Address',
    password: isHindi ? 'पासवर्ड' : 'Password',
    loggingIn: isHindi ? 'लॉगिन हो रहा है...' : 'Logging in...',
    loginNow: isHindi ? 'लॉगिन करें' : 'Login',
    noAccount: isHindi ? 'अकाउंट नहीं है?' : "Don't have an account?",
    createAccount: isHindi ? 'अकाउंट बनाएँ' : 'Create Account',

    registerTitle: isHindi ? 'नया अकाउंट बनाएँ' : 'Create Your Account',
    registerSubtitle: isHindi
      ? 'TextileLoop AI से जुड़ने के लिए रजिस्टर करें'
      : 'Register to join TextileLoop AI',

    fullName: isHindi ? 'पूरा नाम' : 'Full Name',
    phone: isHindi ? 'फोन नंबर' : 'Phone Number',
    selectRole: isHindi ? 'अपनी भूमिका चुनें' : 'Select Your Role',
    factoryRole: isHindi ? 'फैक्ट्री' : 'Factory',
    buyerRole: isHindi ? 'खरीदार' : 'Buyer',
    recyclerRole: isHindi ? 'रीसाइकलर' : 'Recycler',
    registering: isHindi ? 'रजिस्टर हो रहा है...' : 'Registering...',
    registerNow: isHindi ? 'रजिस्टर करें' : 'Register',
    haveAccount: isHindi ? 'पहले से अकाउंट है?' : 'Already have an account?',
    loginHere: isHindi ? 'यहाँ लॉगिन करें' : 'Login Here',

    registrationSuccess: isHindi
      ? 'रजिस्ट्रेशन सफल रहा! अब लॉगिन करें।'
      : 'Registration successful! Please login now.',

    footerPlatform: isHindi
      ? 'AI आधारित कपड़ा अपशिष्ट पुनर्चक्रण विनिमय प्लेटफॉर्म ♻'
      : 'AI-Based Textile Waste Recycling Exchange Platform ♻'
  }

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoading(true)

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      })

      if (!data.token || !data.user) {
        throw new Error('Invalid login response from server')
      }

      const role = String(data.user.role || '').toLowerCase()

      if (!['factory', 'buyer', 'recycler'].includes(role)) {
        throw new Error('Your account has an unsupported role.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setSavedUser(data.user)
      setActiveDashboard(role)

      setLoginOpen(false)
      setRegisterOpen(false)
      setEmail('')
      setPassword('')
      setLoginError('')
    } catch (error) {
      setLoginError(error.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault()
    setRegisterError('')

    if (registerForm.password.length < 6) {
      setRegisterError(
        isHindi
          ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
          : 'Password must be at least 6 characters long.'
      )
      return
    }

    setRegisterLoading(true)

    try {
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: registerForm.name.trim(),
          email: registerForm.email.trim().toLowerCase(),
          password: registerForm.password,
          phone: registerForm.phone.trim(),
          role: registerForm.role
        })
      })

      alert(data.message || t.registrationSuccess)

      setRegisterForm(emptyRegisterForm)
      setRegisterOpen(false)
      setLoginOpen(true)
      setLoginError('')
    } catch (error) {
      setRegisterError(error.message || 'Unable to register')
    } finally {
      setRegisterLoading(false)
    }
  }

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setSavedUser(null)
    setActiveDashboard('')

    setDashboardStats(emptyStats)
    setReceivedOffers([])
    setOffersError('')
    setDashboardError('')
    setListings([])
    setListingsError('')
    setSelectedListing(null)
    setOfferForm(emptyOfferForm)
    setListingForm(emptyListingForm)
    setOfferFormError('')
    setLoginError('')
    setRegisterError('')
    setLoginOpen(false)
    setRegisterOpen(false)
  }

  // FACTORY DASHBOARD API
  const fetchFactoryDashboard = useCallback(async () => {
    setDashboardLoading(true)
    setDashboardError('')

    try {
      const data = await apiRequest('/offers/dashboard')

      setDashboardStats({
        ...emptyStats,
        ...(data.dashboard || {})
      })
    } catch (error) {
      setDashboardError(error.message || 'Unable to load dashboard')
    } finally {
      setDashboardLoading(false)
    }
  }, [])

  // GET LISTINGS
  const fetchListings = useCallback(async () => {
    setListingsLoading(true)
    setListingsError('')

    try {
      const data = await apiRequest('/listings')
      setListings(Array.isArray(data.listings) ? data.listings : [])
    } catch (error) {
      setListingsError(error.message || 'Unable to load listings')
    } finally {
      setListingsLoading(false)
    }
  }, [])

  // CREATE LISTING
  const handleCreateListing = async (e) => {
    e.preventDefault()
    setListingsError('')

    if (Number(listingForm.quantity) <= 0) {
      setListingsError(
        isHindi
          ? 'मात्रा शून्य से अधिक होनी चाहिए।'
          : 'Quantity must be greater than zero.'
      )
      return
    }

    if (
      listingForm.expected_price !== '' &&
      Number(listingForm.expected_price) < 0
    ) {
      setListingsError(
        isHindi
          ? 'अपेक्षित कीमत नकारात्मक नहीं हो सकती।'
          : 'Expected price cannot be negative.'
      )
      return
    }

    setListingSubmitting(true)

    try {
      const data = await apiRequest('/listings', {
        method: 'POST',
        body: JSON.stringify({
          title: listingForm.title.trim(),
          description: listingForm.description.trim(),
          category: listingForm.category,
          quantity: Number(listingForm.quantity),
          unit: listingForm.unit,
          location: listingForm.location.trim(),
          expected_price:
            listingForm.expected_price !== ''
              ? Number(listingForm.expected_price)
              : null
        })
      })

      alert(
        data.message ||
          (isHindi
            ? 'कपड़ा अपशिष्ट लिस्टिंग सफलतापूर्वक बनाई गई!'
            : 'Textile waste listing created successfully!')
      )

      setListingForm(emptyListingForm)

      await fetchListings()
      await fetchFactoryDashboard()
    } catch (error) {
      setListingsError(error.message || 'Unable to create listing')
    } finally {
      setListingSubmitting(false)
    }
  }

  // SEND OFFER
  const handleSendOffer = async (e) => {
    e.preventDefault()
    setOfferFormError('')

    if (!selectedListing) {
      setOfferFormError(
        isHindi ? 'पहले एक लिस्टिंग चुनें।' : 'Please select a listing first.'
      )
      return
    }

    if (!offerForm.price || Number(offerForm.price) <= 0) {
      setOfferFormError(
        isHindi
          ? 'कृपया सही ऑफर कीमत दर्ज करें।'
          : 'Please enter a valid offer price.'
      )
      return
    }

    setOfferSubmitting(true)

    try {
      const data = await apiRequest('/offers', {
        method: 'POST',
        body: JSON.stringify({
          listing_id: selectedListing.id,
          offered_price: Number(offerForm.price),
          message: offerForm.message.trim() || null
        })
      })

      alert(
        data.message ||
          (isHindi ? 'ऑफर सफलतापूर्वक जमा किया गया!' : 'Offer submitted successfully!')
      )

      setSelectedListing(null)
      setOfferForm(emptyOfferForm)
      setOfferFormError('')
    } catch (error) {
      setOfferFormError(error.message || 'Unable to submit offer')
    } finally {
      setOfferSubmitting(false)
    }
  }

  // GET RECEIVED OFFERS
  const fetchReceivedOffers = useCallback(async () => {
    setOffersLoading(true)
    setOffersError('')

    try {
      const data = await apiRequest('/offers/received')
      setReceivedOffers(Array.isArray(data.offers) ? data.offers : [])
    } catch (error) {
      setOffersError(error.message || 'Unable to load received offers')
    } finally {
      setOffersLoading(false)
    }
  }, [])

  // ACCEPT OR REJECT OFFER
  const handleOfferStatus = async (offerId, status) => {
    const action = status === 'accepted' ? 'Accept' : 'Reject'

    const confirmation = isHindi
      ? status === 'accepted'
        ? t.confirmAccept
        : t.confirmReject
      : `Are you sure you want to ${action.toLowerCase()} this offer?`

    if (!window.confirm(confirmation)) return

    setUpdatingOfferId(offerId)
    setOffersError('')

    try {
      const data = await apiRequest(`/offers/${offerId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      })

      alert(
        data.message ||
          (isHindi
            ? `ऑफर ${status === 'accepted' ? 'स्वीकृत' : 'अस्वीकृत'} किया गया!`
            : `Offer ${status} successfully!`)
      )

      await fetchReceivedOffers()
      await fetchFactoryDashboard()
    } catch (error) {
      setOffersError(error.message || `Unable to ${action.toLowerCase()} offer`)
    } finally {
      setUpdatingOfferId(null)
    }
  }

  // LOAD DASHBOARD DATA AFTER LOGIN
  useEffect(() => {
    if (activeDashboard === 'factory') {
      fetchFactoryDashboard()
      fetchReceivedOffers()
      fetchListings()
    }

    if (activeDashboard === 'buyer' || activeDashboard === 'recycler') {
      fetchListings()
    }
  }, [
    activeDashboard,
    fetchFactoryDashboard,
    fetchReceivedOffers,
    fetchListings
  ])

  // DASHBOARD
  if (activeDashboard) {
    const user = savedUser || getSavedUser()

    const dashboardInfo = {
      factory: {
        title: t.factory,
        description: isHindi
          ? 'कपड़ा अपशिष्ट लिस्टिंग, प्राप्त ऑफर और पुनर्चक्रण विनिमय प्रबंधित करें।'
          : 'Manage textile waste listings, received offers and recycling exchanges.',
        features: t.factoryFeatures
      },

      recycler: {
        title: t.recycler,
        description: isHindi
          ? 'कपड़ा अपशिष्ट लिस्टिंग खोजें और पुनर्चक्रण ऑफर भेजें।'
          : 'Discover textile waste listings and submit recycling offers.',
        features: t.recyclerFeatures
      },

      buyer: {
        title: t.buyer,
        description: isHindi
          ? 'कपड़ा अपशिष्ट सामग्री खोजें और खरीद ऑफर भेजें।'
          : 'Discover textile waste materials and submit purchase offers.',
        features: t.buyerFeatures
      }
    }

    const dashboard = dashboardInfo[activeDashboard]

    const myListings = listings.filter(
      (listing) => Number(listing.user_id) === Number(user?.id)
    )

    const availableListings = listings.filter((listing) => {
      return String(listing.status || 'available').toLowerCase() === 'available'
    })

    const exchangeListings = availableListings.filter(
      (listing) => Number(listing.user_id) !== Number(user?.id)
    )

    return (
      <div className="dashboard-page">
        <nav className="navbar dashboard-navbar">
          <a href="#dashboard" className="brand">
            <span className="brand-mark">♻</span>
            Textile<span className="brand-green">Loop AI</span>
          </a>

          <div className="nav-actions">
            <span className="dashboard-user">
              {t.welcome}, {user?.name || 'User'}
            </span>

            <button
              className="language-btn"
              onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
            >
              {t.language}
            </button>

            <button className="login-btn" onClick={handleLogout}>
              {t.logout}
            </button>
          </div>
        </nav>

        <main className="dashboard-content">
          <div className="dashboard-welcome">
            <span className="section-eyebrow">{t.workspace}</span>

            <h1>{dashboard?.title || t.userDashboard}</h1>

            <p>
              {t.welcome} {user?.name || 'User'}! {t.loggedInAs}{' '}
              <strong>{t[activeDashboard]}</strong>.
            </p>

            <p>
              {dashboard?.description || t.dashboardWelcome}
            </p>
            <TextileChatbot />
          </div>

          {/* FACTORY STATISTICS */}
          {activeDashboard === 'factory' && (
            <section className="factory-stats-section">
              <h2>{t.overview}</h2>

              {dashboardLoading && <p>{t.loadingStats}</p>}

              {dashboardError && (
                <p className="login-error">{dashboardError}</p>
              )}

              {!dashboardLoading && !dashboardError && (
                <div className="factory-stats-grid">
                  <div className="factory-stat-card">
                    <span className="factory-stat-icon">▤</span>
                    <p>{t.totalListings}</p>
                    <h2>{dashboardStats.totalListings}</h2>
                  </div>

                  <div className="factory-stat-card">
                    <span className="factory-stat-icon">♻</span>
                    <p>{t.availableListings}</p>
                    <h2>{dashboardStats.availableListings}</h2>
                  </div>

                  <div className="factory-stat-card">
                    <span className="factory-stat-icon">⇄</span>
                    <p>{t.receivedOffers}</p>
                    <h2>{dashboardStats.receivedOffers}</h2>
                  </div>

                  <div className="factory-stat-card">
                    <span className="factory-stat-icon">✓</span>
                    <p>{t.acceptedOffers}</p>
                    <h2>{dashboardStats.acceptedOffers}</h2>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* FACTORY CREATE LISTING */}
          {activeDashboard === 'factory' && (
            <section className="received-offers-section">
              <div className="received-offers-heading">
                <div>
                  <span className="section-eyebrow">
                    {isHindi ? 'फैक्ट्री लिस्टिंग' : 'FACTORY LISTINGS'}
                  </span>

                  <h2>{t.createListing}</h2>
                  <p>{t.publishWaste}</p>
                </div>
              </div>

              <form className="listing-form" onSubmit={handleCreateListing}>
                <div className="listing-form-grid">
                  <label>
                    {t.wasteTitle} *
                    <input
                      type="text"
                      value={listingForm.title}
                      onChange={(e) =>
                        setListingForm({ ...listingForm, title: e.target.value })
                      }
                      placeholder={t.listingPlaceholder}
                      required
                    />
                  </label>

                  <label>
                    {t.categoryLabel} *
                    <select
                      value={listingForm.category}
                      onChange={(e) =>
                        setListingForm({
                          ...listingForm,
                          category: e.target.value
                        })
                      }
                      required
                    >
                      <option value="">{t.selectCategory}</option>
                      <option value="Cotton">{t.cotton}</option>
                      <option value="Polyester">{t.polyester}</option>
                      <option value="Wool">{t.wool}</option>
                      <option value="Silk">{t.silk}</option>
                      <option value="Mixed Fabric">{t.mixedFabric}</option>
                      <option value="Other">{t.other}</option>
                    </select>
                  </label>

                  <label>
                    {t.quantity} *
                    <input
                      type="number"
                      min="0.01"
                      step="any"
                      value={listingForm.quantity}
                      onChange={(e) =>
                        setListingForm({
                          ...listingForm,
                          quantity: e.target.value
                        })
                      }
                      placeholder={t.enterQuantity}
                      required
                    />
                  </label>

                  <label>
                    {t.unit} *
                    <select
                      value={listingForm.unit}
                      onChange={(e) =>
                        setListingForm({ ...listingForm, unit: e.target.value })
                      }
                      required
                    >
                      <option value="kg">{t.kilogram}</option>
                      <option value="ton">{t.ton}</option>
                      <option value="piece">{t.piece}</option>
                    </select>
                  </label>

                  <label>
                    {t.location} *
                    <input
                      type="text"
                      value={listingForm.location}
                      onChange={(e) =>
                        setListingForm({
                          ...listingForm,
                          location: e.target.value
                        })
                      }
                      placeholder={t.cityLocation}
                      required
                    />
                  </label>

                  <label>
                    {t.expectedPrice}
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={listingForm.expected_price}
                      onChange={(e) =>
                        setListingForm({
                          ...listingForm,
                          expected_price: e.target.value
                        })
                      }
                      placeholder={t.optional}
                    />
                  </label>
                </div>

                <label className="listing-description-label">
                  {t.description}
                  <textarea
                    rows="4"
                    value={listingForm.description}
                    onChange={(e) =>
                      setListingForm({
                        ...listingForm,
                        description: e.target.value
                      })
                    }
                    placeholder={t.wasteDescriptionPlaceholder}
                  />
                </label>

                {listingsError && (
                  <p className="login-error">{listingsError}</p>
                )}

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={listingSubmitting}
                >
                  {listingSubmitting ? t.creating : `+ ${t.create}`}
                </button>
              </form>
            </section>
          )}

          {/* FACTORY MY LISTINGS */}
          {activeDashboard === 'factory' && (
            <section className="received-offers-section">
              <div className="received-offers-heading">
                <div>
                  <span className="section-eyebrow">
                    {isHindi ? 'मेरी फैक्ट्री लिस्टिंग' : 'MY FACTORY LISTINGS'}
                  </span>

                  <h2>{t.myListings}</h2>
                  <p>{t.viewListings}</p>
                </div>

                <button
                  className="secondary-btn"
                  onClick={fetchListings}
                  disabled={listingsLoading}
                >
                  {listingsLoading ? t.refreshing : t.refresh}
                </button>
              </div>

              {listingsLoading && <p>{t.loadingYourListings}</p>}

              {listingsError && (
                <p className="login-error">{listingsError}</p>
              )}

              {!listingsLoading && !listingsError && myListings.length === 0 && (
                <div className="offers-empty">
                  <span>♻</span>
                  <h3>{t.noListings}</h3>
                  <p>
                    {isHindi
                      ? 'आपकी फैक्ट्री की बनाई गई लिस्टिंग यहाँ दिखाई देंगी।'
                      : "Your factory's created listings will appear here."}
                  </p>
                </div>
              )}

              {!listingsLoading && myListings.length > 0 && (
                <div className="received-offers-grid">
                  {myListings.map((listing) => (
                    <div className="received-offer-card" key={listing.id}>
                      <div className="received-offer-top">
                        <span className="received-offer-icon">♻</span>

                        <span className="offer-status status-accepted">
                          {formatStatus(listing.status, isHindi)}
                        </span>
                      </div>

                      <h3>{listing.title}</h3>

                      <p className="offer-detail">
                        {t.categoryText} {listing.category}
                      </p>

                      <p className="offer-detail">
                        {t.quantityText} {listing.quantity} {listing.unit}
                      </p>

                      <p className="offer-detail">
                        {t.locationText} {listing.location}
                      </p>

                      {listing.expected_price != null && (
                        <p className="offer-price">
                          {t.expectedPriceText} {formatPrice(listing.expected_price)}
                        </p>
                      )}

                      {listing.description && (
                        <p className="offer-message">{listing.description}</p>
                      )}

                      <p className="offer-final-status">
                        {t.listingId} {listing.id}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* BUYER AND RECYCLER BROWSE */}
          {(activeDashboard === 'buyer' || activeDashboard === 'recycler') && (
            <section className="received-offers-section">
              <div className="received-offers-heading">
                <div>
                  <span className="section-eyebrow">TEXTILE EXCHANGE</span>
                  <h2>{t.availableWaste}</h2>
                  <p>{t.browseWaste}</p>
                </div>

                <button
                  className="secondary-btn"
                  onClick={fetchListings}
                  disabled={listingsLoading}
                >
                  {listingsLoading ? t.refreshing : t.refresh}
                </button>
              </div>

              {listingsLoading && <p>{t.loadingListings}</p>}

              {listingsError && (
                <p className="login-error">{listingsError}</p>
              )}

              {!listingsLoading && !listingsError && exchangeListings.length === 0 && (
                <div className="offers-empty">
                  <span>♻</span>
                  <h3>{t.noExchangeListings}</h3>
                  <p>
                    {isHindi
                      ? 'फैक्ट्री की अपशिष्ट लिस्टिंग यहाँ दिखाई देंगी।'
                      : 'Factory waste listings will appear here.'}
                  </p>
                </div>
              )}

              {!listingsLoading && exchangeListings.length > 0 && (
                <div className="received-offers-grid">
                  {exchangeListings.map((listing) => (
                    <div className="received-offer-card" key={listing.id}>
                      <div className="received-offer-top">
                        <span className="received-offer-icon">♻</span>

                        <span className="offer-status status-accepted">
                          {t.available}
                        </span>
                      </div>

                      <h3>{listing.title}</h3>

                      <p className="offer-detail">
                        {t.categoryText} {listing.category}
                      </p>

                      <p className="offer-detail">
                        {t.quantityText} {listing.quantity} {listing.unit}
                      </p>

                      <p className="offer-detail">
                        {t.locationText} {listing.location}
                      </p>

                      {listing.expected_price != null && (
                        <p className="offer-price">
                          {t.expectedPriceText} {formatPrice(listing.expected_price)}
                        </p>
                      )}

                      {listing.description && (
                        <p className="offer-message">{listing.description}</p>
                      )}

                      <p className="offer-final-status">
                        {t.listingId} {listing.id}
                      </p>

                      <button
                        className="primary-btn"
                        onClick={() => {
                          setSelectedListing(listing)
                          setOfferForm(emptyOfferForm)
                          setOfferFormError('')
                        }}
                      >
                        {t.sendOffer}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* OFFER SUBMISSION FORM */}
              {selectedListing && (
                <div className="received-offers-section">
                  <div className="received-offers-heading">
                    <div>
                      <span className="section-eyebrow">
                        {isHindi ? 'अपना ऑफर भेजें' : 'SUBMIT YOUR OFFER'}
                      </span>

                      <h2>
                        {t.offerFor} {selectedListing.title}
                      </h2>

                      <p>
                        {t.factoryListing} #{selectedListing.id}
                      </p>
                    </div>
                  </div>

                  <form className="listing-form" onSubmit={handleSendOffer}>
                    <div className="listing-form-grid">
                      <label>
                        {t.offerPrice} *
                        <input
                          type="number"
                          min="0.01"
                          step="any"
                          value={offerForm.price}
                          onChange={(e) =>
                            setOfferForm({
                              ...offerForm,
                              price: e.target.value
                            })
                          }
                          placeholder={t.enterOfferPrice}
                          required
                        />
                      </label>
                    </div>

                    <label className="listing-description-label">
                      {t.message}
                      <textarea
                        rows="4"
                        value={offerForm.message}
                        onChange={(e) =>
                          setOfferForm({
                            ...offerForm,
                            message: e.target.value
                          })
                        }
                        placeholder={t.offerMessagePlaceholder}
                      />
                    </label>

                    <p className="offer-detail">
                      {t.listingQuantity} {selectedListing.quantity} {selectedListing.unit}
                    </p>

                    <p className="offer-detail">{t.offerInfo}</p>

                    {offerFormError && (
                      <p className="login-error">{offerFormError}</p>
                    )}

                    <button
                      type="submit"
                      className="primary-btn"
                      disabled={offerSubmitting}
                    >
                      {offerSubmitting ? t.submitting : t.submitOffer}
                    </button>

                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => {
                        setSelectedListing(null)
                        setOfferForm(emptyOfferForm)
                        setOfferFormError('')
                      }}
                    >
                      {t.cancel}
                    </button>
                  </form>
                </div>
              )}
            </section>
          )}

          {/* FACTORY RECEIVED OFFERS */}
          {activeDashboard === 'factory' && (
            <section className="received-offers-section">
              <div className="received-offers-heading">
                <div>
                  <span className="section-eyebrow">FACTORY EXCHANGE</span>
                  <h2>{t.receivedOffers}</h2>
                  <p>{t.reviewOffers}</p>
                </div>

                <button
                  className="secondary-btn"
                  onClick={fetchReceivedOffers}
                  disabled={offersLoading}
                >
                  {offersLoading ? t.refreshing : t.refresh}
                </button>
              </div>

              {offersLoading && (
                <p className="offers-message">{t.loadingReceived}</p>
              )}

              {offersError && <p className="login-error">{offersError}</p>}

              {!offersLoading && !offersError && receivedOffers.length === 0 && (
                <div className="offers-empty">
                  <span>⇄</span>
                  <h3>{t.noOffers}</h3>
                  <p>
                    {isHindi
                      ? 'खरीदारों और रिसाइकलरों के ऑफर यहाँ दिखाई देंगे।'
                      : 'Offers from buyers and recyclers will appear here.'}
                  </p>
                </div>
              )}

              {!offersLoading && receivedOffers.length > 0 && (
                <div className="received-offers-grid">
                  {receivedOffers.map((offer) => {
                    const offerStatus = String(
                      offer.status || 'pending'
                    ).toLowerCase()

                    const offerName = offer.users?.name || 'Buyer / Recycler'

                    const listingName =
                      offer.textile_listings?.title || 'Textile Waste Listing'

                    const isPending = offerStatus === 'pending'

                    return (
                      <div className="received-offer-card" key={offer.id}>
                        <div className="received-offer-top">
                          <span className="received-offer-icon">⇄</span>

                          <span className={`offer-status status-${offerStatus}`}>
                            {formatStatus(offerStatus, isHindi)}
                          </span>
                        </div>

                        <h3>{listingName}</h3>

                        <p className="offer-sender">
                          {t.offerFrom} <strong>{offerName}</strong>
                        </p>

                        {offer.offered_price != null && (
                          <p className="offer-price">
                            {t.priceLabel} {formatPrice(offer.offered_price)}
                          </p>
                        )}

                        {offer.message && (
                          <p className="offer-message">
                            {t.message}: {offer.message}
                          </p>
                        )}

                        {isPending ? (
                          <div className="offer-action-buttons">
                            <button
                              className="offer-accept-btn"
                              disabled={updatingOfferId === offer.id}
                              onClick={() =>
                                handleOfferStatus(offer.id, 'accepted')
                              }
                            >
                              {updatingOfferId === offer.id
                                ? t.update
                                : t.accept}
                            </button>

                            <button
                              className="offer-reject-btn"
                              disabled={updatingOfferId === offer.id}
                              onClick={() =>
                                handleOfferStatus(offer.id, 'rejected')
                              }
                            >
                              {updatingOfferId === offer.id
                                ? t.update
                                : t.reject}
                            </button>
                          </div>
                        ) : (
                          <p className="offer-final-status">
                            {offerStatus === 'accepted'
                              ? t.offerAcceptedMessage
                              : t.offerRejectedMessage}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          )}

          {/* DASHBOARD FEATURE OVERVIEW */}
          <div className="dashboard-grid">
            {(dashboard?.features || []).map((feature, index) => (
              <div className="dashboard-card" key={index}>
                <div className="dashboard-card-icon">
                  {['♻', '▤', '⇄', '↗'][index % 4]}
                </div>

                <h3>{feature}</h3>

                <p>
                  {activeDashboard === 'factory'
                    ? t.dashboardCardFactory
                    : t.dashboardCardExchange}
                </p>
              </div>
            ))}
          </div>

          <div className="dashboard-actions">
            <button
              className="primary-btn"
              onClick={() => setActiveDashboard('')}
            >
              {t.backHome}
            </button>

            <button className="login-btn" onClick={handleLogout}>
              {t.logout}
            </button>
          </div>
        </main>

        <footer className="footer dashboard-footer">
          <div className="footer-bottom">
            <span>TextileLoop AI</span>
            <span>{t.footerPlatform}</span>
          </div>
        </footer>
      </div>
    )
  }

  // HOMEPAGE
  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">♻</span>
          Textile<span className="brand-green">Loop AI</span>
        </a>

        <div className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="#features">{t.services}</a>
          <a href="#impact">{t.impact}</a>
          <a href="#scanner">{t.technology}</a>
          <a href="#about">{t.about}</a>
        </div>

        <div className="nav-actions">
          <button
            className="language-btn"
            onClick={() => setLanguage(isHindi ? 'en' : 'hi')}
          >
            {t.language}
          </button>

          <button
            className="login-btn"
            onClick={() => {
              setLoginError('')
              setLoginOpen(true)
            }}
          >
            {t.login}
          </button>

          <button
            className="nav-cta"
            onClick={() => {
              setRegisterError('')
              setRegisterOpen(true)
            }}
          >
            {t.register} ↗
          </button>
        </div>
      </nav>
      <TextileChatbot />

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            {t.eyebrow}
          </div>

          <p className="project-label">{t.projectName}</p>

          <h1>{t.heroTitle}</h1>

          <p className="hero-description">{t.heroDescription}</p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => {
                setLoginError('')
                setLoginOpen(true)
              }}
            >
              {t.explore}
            </button>

            <button
              className="secondary-btn"
              onClick={() =>
                document.getElementById('scanner')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }
            >
              {t.discover}
            </button>
          </div>

          <div className="certification-row">
            <div className="cert-item">
              <span className="cert-symbol">♻</span>
              <span>{t.sustainable}</span>
            </div>

            <div className="cert-item">
              <span className="cert-symbol">✳</span>
              <span>{t.aiPowered}</span>
            </div>

            <div className="cert-item">
              <span className="cert-symbol">◎</span>
              <span>{t.circular}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-caption">
            <span className="caption-dot"></span>
            {t.visualCaption}
          </div>

          <div className="scanner-visual">
            <div className="fabric-scene">
              <div className="fabric-piece fabric-blue"></div>
              <div className="fabric-piece fabric-beige"></div>
              <div className="fabric-piece fabric-green"></div>
              <div className="fabric-piece fabric-white"></div>

              <div className="scanner-corner corner-tl"></div>
              <div className="scanner-corner corner-tr"></div>
              <div className="scanner-corner corner-bl"></div>
              <div className="scanner-corner corner-br"></div>

              <div className="scanner-line"></div>

              <div className="scanner-center">
                <span>♻</span>
              </div>

              <div className="scanner-label">
                <span className="caption-dot"></span>
                {t.scanning}
              </div>
            </div>
          </div>

          <div className="analysis-chip chip-top">
            <span className="chip-check">✳</span>
            <div>
              <small>{t.aiAnalysis}</small>
              <strong>{t.detected}</strong>
            </div>
          </div>

          <div className="analysis-chip chip-middle">
            <div>
              <small>{t.suggested}</small>
              <strong>{t.fabric}</strong>
            </div>
            <span className="chip-category">AI</span>
          </div>

          <div className="analysis-chip chip-bottom">
            <span className="chip-leaf">♻</span>
            <div>
              <strong>{t.potential}</strong>
              <small>{t.assessment}</small>
            </div>
          </div>

          <div className="visual-note">
            {isHindi
              ? 'AI सुझाव प्रारंभिक हैं, सामग्री का प्रमाणन नहीं।'
              : 'AI suggestions are preliminary, not material certification.'}
          </div>
        </div>
      </section>

      {/* TEXTILELOOP AI SCANNER */}
      <TextileScanner isHindi={isHindi} />
     


            {/* TEXTILE RECYCLING IMAGE SECTION */}
      <section className="how-section" id="textile-recycling">
        <div className="section-heading">
          <span className="section-eyebrow">
            {isHindi ? 'कपड़ा अपशिष्ट पुनर्चक्रण' : 'TEXTILE WASTE RECYCLING'}
          </span>

          <h2>
            {isHindi
              ? 'कपड़े के अपशिष्ट को उपयोगी संसाधन बनाएँ'
              : 'Turn Textile Waste into Valuable Resources'}
          </h2>

          <p>
            {isHindi
              ? 'कपड़े के अपशिष्ट को खोजें, वर्गीकृत करें और पुनर्चक्रण के लिए उपयुक्त भागीदारों से जोड़ें।'
              : 'Discover, classify and connect textile waste with suitable recycling partners.'}
          </p>
        </div>

        <div className="how-grid">
          <div className="how-card">
            <div className="how-icon">🧵</div>
            <span className="card-number">
              {isHindi ? 'कपड़ा सामग्री' : 'TEXTILE MATERIAL'}
            </span>
            <h3>
              {isHindi ? 'कपड़े की पहचान' : 'Textile Identification'}
            </h3>
            <p>
              {isHindi
                ? 'कपास, पॉलिएस्टर, ऊन और मिश्रित कपड़े जैसे अपशिष्ट को पहचानें।'
                : 'Identify textile waste such as cotton, polyester, wool and mixed fabrics.'}
            </p>
          </div>

          <div className="how-card">
            <div className="how-icon">♻</div>
            <span className="card-number">
              {isHindi ? 'पुनर्चक्रण' : 'RECYCLING'}
            </span>
            <h3>
              {isHindi ? 'स्मार्ट पुनर्चक्रण' : 'Smart Recycling'}
            </h3>
            <p>
              {isHindi
                ? 'अपशिष्ट को दोबारा उपयोग करने और संसाधन बचाने के अवसर खोजें।'
                : 'Explore opportunities to reuse textile waste and conserve resources.'}
            </p>
          </div>

          <div className="how-card">
            <div className="how-icon">🏭</div>
            <span className="card-number">
              {isHindi ? 'फैक्ट्री कनेक्शन' : 'FACTORY CONNECTION'}
            </span>
            <h3>
              {isHindi ? 'फैक्ट्री से जुड़ें' : 'Connect with Factories'}
            </h3>
            <p>
              {isHindi
                ? 'फैक्ट्रियों की अपशिष्ट लिस्टिंग देखें और पुनर्चक्रण ऑफर भेजें।'
                : 'Browse factory waste listings and submit recycling offers.'}
            </p>
          </div>

          <div className="how-card impact-card">
            <div className="how-icon">🌱</div>
            <span className="card-number">
              {isHindi ? 'पर्यावरण प्रभाव' : 'ENVIRONMENTAL IMPACT'}
            </span>
            <h3>
              {isHindi ? 'टिकाऊ भविष्य' : 'Sustainable Future'}
            </h3>
            <p>
              {isHindi
                ? 'कपड़ा अपशिष्ट को लैंडफिल से दूर रखने और चक्रीय अर्थव्यवस्था को बढ़ावा देने में मदद करें।'
                : 'Help divert textile waste from landfills and support a circular economy.'}
            </p>
          </div>
        </div>
      </section>
      <section className="seo-textile-section">
  <div className="seo-textile-content">
    <span className="seo-textile-label">{t.seoEyebrow}</span>

    <h2>{t.seoTitle}</h2>

    <p>{t.seoDescription}</p>

    <p>{t.seoDescription2}</p>

    <div className="seo-textile-tags">
      <span>{t.seoTag1}</span>
      <span>{t.seoTag2}</span>
      <span>{t.seoTag3}</span>
      <span>{t.seoTag4}</span>
    </div>
  </div>
</section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="features">
        <div className="section-heading">
          <span className="section-eyebrow">{t.howEyebrow}</span>
          <h2>{t.howTitle}</h2>
          <p>{t.howDescription}</p>
        </div>

        <div className="how-grid">
          <div className="how-card">
            <div className="how-icon">⌕</div>
            <span className="card-number">{t.identify}</span>
            <h3>{t.aiAnalysisTitle}</h3>
            <p>{t.aiAnalysisDesc}</p>
            <a href="#scanner" className="card-link">{t.scannerLink}</a>
          </div>

          <div className="how-card" id="solutions">
            <div className="how-icon">▤</div>
            <span className="card-number">{t.connect}</span>
            <h3>{t.smartRecycling}</h3>
            <p>{t.smartRecyclingDesc}</p>
            <a href="#solutions" className="card-link">{t.solutionsLink}</a>
          </div>

          <div className="how-card">
            <div className="how-icon">⇄</div>
            <span className="card-number">{t.exchange}</span>
            <h3>{t.wasteExchange}</h3>
            <p>{t.exchangeDesc}</p>
            <a href="#impact" className="card-link">{t.exchangeLink}</a>
          </div>

          <div className="how-card impact-card" id="impact">
            <div className="how-icon">↗</div>
            <span className="card-number">{t.track}</span>
            <h3>{t.impactDashboard}</h3>
            <p>{t.dashboardDesc}</p>
            <a href="#about" className="card-link">{t.dashboardLink}</a>
          </div>
        </div>
      </section>

      {/* AI TECHNOLOGY */}
      <section className="technology-section" id="scanner">
       
        <div className="technology-content">
          <span className="section-eyebrow">{t.techEyebrow}</span>
          <h2>{t.techTitle}</h2>
          <p>{t.techDescription}</p>

          <div className="technology-points">
            <div><span>✓</span> {t.point1}</div>
            <div><span>✓</span> {t.point2}</div>
            <div><span>✓</span> {t.point3}</div>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setLoginError('')
              setLoginOpen(true)
            }}
          >
            {t.techButton}
          </button>
        </div>

        <div className="technology-preview">
          <div className="preview-header">
            <div className="preview-brand">
              <span>♻</span> {t.analyzer}
            </div>
            <span className="preview-version">{t.preview}</span>
          </div>

          <div className="preview-image">
            <div className="preview-fabric"></div>
            <div className="preview-scan-line"></div>

            <div className="preview-badge">
              <span className="caption-dot"></span>
              {t.aiAssisted}
            </div>
          </div>

          <div className="preview-result">
            <div>
              <small>{t.category}</small>
              <h3>{t.textileWaste}</h3>
            </div>

            <div className="result-status">{t.preliminary}</div>
          </div>

          <div className="preview-bottom">
            <span>✳ {t.aiSuggestions}</span>
            <span>♻ {t.recyclingSupport}</span>
          </div>
        </div>
      </section>

      {/* CIRCULARITY TOOLS: fiber taxonomy, pickup scheduler and DPP */}
      <section className="how-section circular-tools-section" id="circular-tools">
        <div className="section-heading">
          <span className="section-eyebrow">CIRCULARITY WORKSPACE</span>
          <h2>From textile sorting to traceable recovery</h2>
          <p>Quickly identify material streams, plan a collection, and explore batch traceability.</p>
        </div>

        <div className="how-grid">
          <div className="how-card taxonomy-card">
            <div className="how-icon">🧶</div>
            <span className="card-number">COLOR-CODED FIBER TAXONOMY</span>
            <h3>Material streams</h3>
            <p>Accessible labels help operators and buyers recognize common textile streams at a glance.</p>
            <div style={{display:'flex', flexWrap:'wrap', gap:10, marginTop:18}}>
              <span style={{background:'#e3f4e9',color:'#17633c',padding:'8px 13px',borderRadius:999,fontWeight:700}}>Natural · Cotton</span>
              <span style={{background:'#e5edff',color:'#254f9a',padding:'8px 13px',borderRadius:999,fontWeight:700}}>Synthetic · Polyester</span>
              <span style={{background:'#f0e7fb',color:'#71429a',padding:'8px 13px',borderRadius:999,fontWeight:700}}>Blends</span>
              <span style={{background:'#e1eff7',color:'#245c7c',padding:'8px 13px',borderRadius:999,fontWeight:700}}>Denim</span>
              <span style={{background:'#fff0dc',color:'#8a541e',padding:'8px 13px',borderRadius:999,fontWeight:700}}>Wool · Other</span>
            </div>
          </div>

          <div className="how-card">
            <div className="how-icon">🚚</div>
            <span className="card-number">PICKUP & LOGISTICS</span>
            <h3>Schedule a collection</h3>
            <p>Book a preferred pickup slot in a guided flow. Route tracking and circularity credits can be connected to logistics services later.</p>
            <button className="primary-btn" onClick={() => { setPickupDone(false); setPickupStep(1); setPickupOpen(true) }}>Book a Pickup ↗</button>
          </div>

          <div className="how-card">
            <div className="how-icon">🪪</div>
            <span className="card-number">DIGITAL PRODUCT PASSPORT</span>
            <h3>Explore batch traceability</h3>
            <p>View a sample traceability record from collection and initial scan through sorting and recycled output.</p>
            <button className="secondary-btn" onClick={() => setPassportOpen(true)}>View Sample Passport ↗</button>
          </div>
        </div>

        <div style={{marginTop:24,padding:20,borderRadius:18,background:'#fff8ec',border:'1px solid #ead9bc',color:'#75552d'}}>
          <strong>AI assessment note:</strong> Fiber composition percentages, button/zipper contaminant detection, and mechanical-versus-chemical pathway selection require validated model outputs. This interface presents those as planned analysis fields, not certified results.
        </div>
      </section>

      {/* PICKUP BOOKING DRAWER */}
      {pickupOpen && (
        <div className="login-overlay" onClick={() => setPickupOpen(false)} style={{zIndex:1200}}>
          <div className="login-modal" onClick={e => e.stopPropagation()} style={{maxWidth:620,width:'min(620px,94vw)',textAlign:'left'}}>
            <button className="modal-close" onClick={() => setPickupOpen(false)} aria-label="Close">×</button>
            <span className="section-eyebrow">PICKUP & LOGISTICS · STEP {pickupDone ? '3' : pickupStep} OF 2</span>
            <h2 style={{marginTop:12}}>Schedule textile collection</h2>
            {pickupDone ? (
              <div style={{padding:18,background:'#e7f6eb',borderRadius:14,color:'#17633c'}}>
                <h3>Pickup request prepared ✓</h3>
                <p>Your booking details are shown as a frontend demo. No logistics provider has been notified.</p>
                <p><strong>{pickupForm.material}</strong> · {pickupForm.quantity} kg · {pickupForm.date} · {pickupForm.time}</p>
                <button className="primary-btn" onClick={() => setPickupOpen(false)}>Done</button>
              </div>
            ) : pickupStep === 1 ? (
              <div style={{display:'grid',gap:14}}>
                <label>Pickup source<select value={pickupForm.source} onChange={e=>setPickupForm({...pickupForm,source:e.target.value})} style={drawerInputStyle}><option>Factory</option><option>Household</option><option>Warehouse</option></select></label>
                <label>Material stream<select value={pickupForm.material} onChange={e=>setPickupForm({...pickupForm,material:e.target.value})} style={drawerInputStyle}><option>Cotton</option><option>Polyester</option><option>Denim</option><option>Blends</option><option>Wool / Other</option></select></label>
                <label>Approx. quantity (kg)<input type="number" min="1" value={pickupForm.quantity} onChange={e=>setPickupForm({...pickupForm,quantity:e.target.value})} placeholder="e.g. 25" style={drawerInputStyle}/></label>
                <label>Collection address<textarea value={pickupForm.address} onChange={e=>setPickupForm({...pickupForm,address:e.target.value})} placeholder="Enter pickup address" style={{...drawerInputStyle,minHeight:80}}/></label>
                <button className="primary-btn" disabled={!pickupForm.quantity || !pickupForm.address} onClick={()=>setPickupStep(2)}>Continue to pickup slot →</button>
              </div>
            ) : (
              <div style={{display:'grid',gap:14}}>
                <label>Preferred date<input type="date" value={pickupForm.date} onChange={e=>setPickupForm({...pickupForm,date:e.target.value})} style={drawerInputStyle}/></label>
                <label>Preferred time<select value={pickupForm.time} onChange={e=>setPickupForm({...pickupForm,time:e.target.value})} style={drawerInputStyle}><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option></select></label>
                <div style={{padding:15,background:'#f0f6f2',borderRadius:12}}><strong>Pickup summary</strong><p>{pickupForm.source} · {pickupForm.material} · {pickupForm.quantity} kg</p><p>{pickupForm.address}</p><small>Live route and circularity-credit redemption are not connected in this prototype.</small></div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap'}}><button className="secondary-btn" onClick={()=>setPickupStep(1)}>← Back</button><button className="primary-btn" disabled={!pickupForm.date} onClick={()=>setPickupDone(true)}>Prepare Booking ✓</button></div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DIGITAL PRODUCT PASSPORT DRAWER */}
      {passportOpen && (
        <div className="login-overlay" onClick={() => setPassportOpen(false)} style={{zIndex:1200}}>
          <div className="login-modal" onClick={e => e.stopPropagation()} style={{maxWidth:650,width:'min(650px,94vw)',textAlign:'left'}}>
            <button className="modal-close" onClick={() => setPassportOpen(false)} aria-label="Close">×</button>
            <span className="section-eyebrow">DIGITAL PRODUCT PASSPORT · SAMPLE RECORD</span>
            <h2 style={{marginTop:12}}>Batch traceability</h2>
            <p style={{color:'#64736b'}}>Example record only—replace sample values with verified database and scan events.</p>
            <div style={{display:'grid',gap:12,marginTop:20}}>
              <div style={passportRowStyle}><span>Batch ID</span><strong>TL-2026-DEMO-014</strong></div>
              <div style={passportRowStyle}><span>Collection origin</span><strong>Factory / Pune (sample)</strong></div>
              <div style={passportRowStyle}><span>AI scan timestamp</span><strong>Awaiting linked scan record</strong></div>
              <div style={passportRowStyle}><span>Material stream</span><strong>Cotton-rich textile · provisional</strong></div>
              <div style={passportRowStyle}><span>Sorting & contaminants</span><strong>Not verified in sample record</strong></div>
              <div style={passportRowStyle}><span>Recycling pathway</span><strong>Pending recycler assessment</strong></div>
              <div style={passportRowStyle}><span>Recycled yarn output</span><strong>Awaiting processing / batch link</strong></div>
            </div>
            <button className="primary-btn" style={{marginTop:20}} onClick={() => setPassportOpen(false)}>Close Passport</button>
          </div>
        </div>
      )}

      {/* ABOUT */}
      <section className="about-section" id="about">
        <span className="section-eyebrow">{t.mission}</span>
        <h2>{t.aboutTitle}</h2>
        <h3 className="about-project-name">{t.projectName}</h3>
        <p>{t.aboutDescription}</p>
      </section>

      {/* REGISTER CTA */}
      <section className="about-section">
        <span className="section-eyebrow">
          {isHindi ? 'TextileLoop AI से जुड़ें' : 'JOIN TEXTILELOOP AI'}
        </span>

        <h2>
          {isHindi
            ? 'आज ही अपना अकाउंट बनाएँ'
            : 'Create Your Account Today'}
        </h2>

        <p>
          {isHindi
            ? 'फैक्ट्री, खरीदार या रिसाइकलर के रूप में रजिस्टर करें और कपड़ा अपशिष्ट पुनर्चक्रण एक्सचेंज में शामिल हों।'
            : 'Register as a factory, buyer or recycler and join the textile waste recycling exchange.'}
        </p>

        <button
          className="primary-btn"
          onClick={() => {
            setRegisterError('')
            setRegisterOpen(true)
          }}
        >
          {t.register} ↗
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <span className="brand-mark">♻</span>
            Textile<span className="brand-green">Loop AI</span>
          </a>

          <p>{t.footerTagline}</p>

          <button
            className="footer-cta"
            onClick={() => {
              setLoginError('')
              setLoginOpen(true)
            }}
          >
            {t.explore}
          </button>
        </div>

        <div className="footer-project-name">{t.footerName}</div>

        <div className="footer-bottom">
          <span>{t.footerName}</span>
          <span>{t.footerEnd}</span>
        </div>
      </footer>

      {/* LOGIN MODAL */}
      {loginOpen && (
        <div
          className="login-overlay"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="login-modal auth-split-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <aside className="auth-brand-panel">
              <div className="auth-brand"><span className="auth-brand-mark">♻</span> TextileLoop <strong>AI</strong></div>
              <span className="auth-brand-pill">♻ {isHindi ? 'AI आधारित टेक्सटाइल रिसाइकलिंग' : 'AI-POWERED TEXTILE RECYCLING'}</span>
              <h1>{isHindi ? <>कपड़े के कचरे को<br/><em>नई ज़िंदगी दें।</em></> : <>Give Textile Waste<br/><em>A Second Life.</em></>}</h1>
              <p>{isHindi ? 'फैक्ट्रियों, खरीदारों और रिसाइकलरों को स्मार्ट पुनर्चक्रण के लिए जोड़ें।' : 'Connect factories, buyers and recyclers for a smarter, more sustainable textile future.'}</p>
              <div className="auth-brand-feature"><span>✦</span><div><b>AI TEXTILE ANALYZER</b><small>{isHindi ? 'कपड़े की पहचान और पुनर्चक्रण सुझाव' : 'Classify fabric and discover recycling options'}</small></div><strong>LIVE</strong></div>
              <small className="auth-brand-copyright">© 2026 TextileLoop AI · Circular Economy</small>
            </aside>
            <section className="auth-form-panel">
            <button
              className="login-close"
              type="button"
              onClick={() => setLoginOpen(false)}
            >
              ×
            </button>

            <h2>{t.loginTitle}</h2>
            <p>{t.loginSubtitle}</p>

            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder={t.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder={t.password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {loginError && <p className="login-error">{loginError}</p>}

              <button type="submit" disabled={loading}>
                {loading ? t.loggingIn : t.loginNow}
              </button>
            </form>

            <p className="modal-switch">
              {t.noAccount}{' '}
              <button
                type="button"
                onClick={() => {
                  setLoginOpen(false)
                  setRegisterError('')
                  setRegisterOpen(true)
                }}
              >
                {t.createAccount}
              </button>
            </p>
            <div className="auth-secure-note">♧ {isHindi ? 'आपके TextileLoop AI कार्यक्षेत्र तक सुरक्षित पहुँच' : 'Secure access to your TextileLoop AI workspace'}</div>
            </section>
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {registerOpen && (
        <div
          className="login-overlay"
          onClick={() => setRegisterOpen(false)}
        >
          <div
            className="login-modal auth-split-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <aside className="auth-brand-panel">
              <div className="auth-brand"><span className="auth-brand-mark">♻</span> TextileLoop <strong>AI</strong></div>
              <span className="auth-brand-pill">♻ {isHindi ? 'AI आधारित टेक्सटाइल रिसाइकलिंग' : 'AI-POWERED TEXTILE RECYCLING'}</span>
              <h1>{isHindi ? <>कपड़े के कचरे को<br/><em>नई ज़िंदगी दें।</em></> : <>Give Textile Waste<br/><em>A Second Life.</em></>}</h1>
              <p>{isHindi ? 'हमारे टिकाऊ कपड़ा विनिमय प्लेटफॉर्म से जुड़ें।' : 'Join a sustainable textile exchange platform built to connect and empower.'}</p>
              <div className="auth-brand-feature"><span>✦</span><div><b>TEXTILELOOP AI WORKSPACE</b><small>{isHindi ? 'फैक्ट्री · खरीदार · रिसाइकलर' : 'Factory · Buyer · Recycler'}</small></div><strong>JOIN</strong></div>
              <small className="auth-brand-copyright">© 2026 TextileLoop AI · Circular Economy</small>
            </aside>
            <section className="auth-form-panel">
            <button
              className="login-close"
              type="button"
              onClick={() => setRegisterOpen(false)}
            >
              ×
            </button>

            <h2>{t.registerTitle}</h2>
            <p>{t.registerSubtitle}</p>

            <form onSubmit={handleRegister}>
              <input
                type="text"
                placeholder={t.fullName}
                value={registerForm.name}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    name: e.target.value
                  })
                }
                required
              />

              <input
                type="email"
                placeholder={t.email}
                value={registerForm.email}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    email: e.target.value
                  })
                }
                required
              />

              <input
                type="password"
                placeholder={t.password}
                value={registerForm.password}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    password: e.target.value
                  })
                }
                minLength="6"
                required
              />

              <input
                type="tel"
                placeholder={t.phone}
                value={registerForm.phone}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    phone: e.target.value
                  })
                }
              />

              <select
                value={registerForm.role}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    role: e.target.value
                  })
                }
                required
              >
                <option value="factory">{t.factoryRole}</option>
                <option value="buyer">{t.buyerRole}</option>
                <option value="recycler">{t.recyclerRole}</option>
              </select>

              {registerError && (
                <p className="login-error">{registerError}</p>
              )}

              <button type="submit" disabled={registerLoading}>
                {registerLoading ? t.registering : t.registerNow}
              </button>
            </form>

            <p className="modal-switch">
              {t.haveAccount}{' '}
              <button
                type="button"
                onClick={() => {
                  setRegisterOpen(false)
                  setLoginError('')
                  setLoginOpen(true)
                }}
              >
                {t.loginHere}
              </button>
            </p>
            <div className="auth-secure-note">♧ {isHindi ? 'आपके TextileLoop AI कार्यक्षेत्र तक सुरक्षित पहुँच' : 'Secure access to your TextileLoop AI workspace'}</div>
            </section>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
