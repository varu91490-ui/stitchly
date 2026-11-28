export type Language = 'kn' | 'en' | 'hi';

export interface Translations {
  appName: string;
  appTagline: string;
  demoBadge: string;
  demoNotice: string;
  
  // Navigation
  navDashboard: string;
  navOrders: string;
  navNewOrder: string;
  navCustomers: string;
  navDeliveries: string;
  navExpenses: string;
  navReports: string;
  navVoiceAssistant: string;
  navGallery: string;
  navFabrics: string;
  navAppointments: string;
  navMeasurements: string;
  navInventory: string;
  navInsights: string;
  navPublicCatalog: string;
  navLogout: string;
  navGroupBusiness: string;
  navGroupStudio: string;
  navGroupManagement: string;
  navGroupSettings: string;
  
  // Auth
  authTitle: string;
  authSubtitle: string;
  username: string;
  password: string;
  confirmPassword: string;
  passwordMismatch: string;
  signUpTitle: string;
  signInTitle: string;
  alreadyRegistered: string;
  createNewAccount: string;
  shopName: string;
  phone: string;
  loginButton: string;
  registerButton: string;
  demoButtonTitle: string;
  demoButtonSubtitle: string;
  dontHaveAccount: string;
  alreadyHaveAccount: string;
  registerTitle: string;
  
  // Dashboard
  todayReceived: string;
  todayExpenses: string;
  todayNetCash: string;
  totalOutstanding: string;
  activeOrders: string;
  readyForDelivery: string;
  revenueChartTitle: string;
  ordersChartTitle: string;
  recentOrdersTitle: string;
  viewAll: string;
  quickActions: string;
  
  // Orders
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  garments: string;
  pricingMode: string;
  totalAmount: string;
  advancePaid: string;
  balanceDue: string;
  deliveryDate: string;
  orderStatus: string;
  allOrders: string;
  createNewOrder: string;
  garmentWisePricing: string;
  combinedPricing: string;
  addGarmentItem: string;
  designReference: string;
  fabricDetails: string;
  specialInstructions: string;
  saveOrder: string;
  orderCreatedSuccess: string;
  
  // Order Status Stages
  statusNew: string;
  statusOrderReceived: string;
  statusMeasured: string;
  statusCutting: string;
  statusStitching: string;
  statusFinishing: string;
  statusReady: string;
  statusDelivered: string;
  statusCancelled: string;
  
  // Garments catalogue
  garmentBlouse: string;
  garmentChuridar: string;
  garmentKurti: string;
  garmentSareeFalls: string;
  garmentLehenga: string;
  garmentGown: string;
  garmentPant: string;
  garmentShirt: string;
  garmentSuit: string;
  garmentSherwani: string;
  garmentAnarkali: string;
  garmentAlteration: string;
  garmentOther: string;
  
  // Measurements
  measurementsTitle: string;
  newMeasurement: string;
  selectGarmentType: string;
  measurementUnit: string;
  inches: string;
  cm: string;
  chestBust: string;
  waist: string;
  hips: string;
  length: string;
  shoulder: string;
  frontNeckDepth: string;
  backNeckDepth: string;
  sleeveLength: string;
  sleeveRound: string;
  armhole: string;
  crossBack: string;
  inseam: string;
  outseam: string;
  thigh: string;
  bottomFlare: string;
  collar: string;
  saveMeasurement: string;
  savedMeasurementsForCustomer: string;
  useThisMeasurement: string;
  
  // Customers
  customersTitle: string;
  searchCustomersPlaceholder: string;
  addNewCustomer: string;
  noCustomersFound: string;
  customerHistory: string;
  
  // Deliveries
  deliveriesTitle: string;
  todayDeliveries: string;
  upcomingDeliveries: string;
  overdueDeliveries: string;
  markDelivered: string;
  
  // Expenses
  expensesTitle: string;
  addExpense: string;
  expenseCategory: string;
  expenseDescription: string;
  expenseAmount: string;
  
  // Voice Assistant
  voiceModalTitle: string;
  voiceStatusListening: string;
  voiceStatusIdle: string;
  voiceStatusProcessing: string;
  voiceTranscriptLabel: string;
  voiceConfidence: string;
  voiceParsedCardTitle: string;
  voiceSaveOrderBtn: string;
  voiceTryCommandsTitle: string;
  
  // Design Gallery
  galleryTitle: string;
  designCode: string;
  difficultyLevel: string;
  applyToOrder: string;
  allDesigns: string;
  blouses: string;
  necklines: string;
  sleeves: string;
  
  // Fabrics
  fabricsTitle: string;
  pricePerMeter: string;
  inStock: string;
  outOfStock: string;
  popularity: string;
  orderWithFabric: string;
  
  // Smart Insights
  insightsTitle: string;
  historicalActuals: string;
  predictiveProjections: string;
  capacityUtilization: string;
  nextMonthRevenue: string;
  clientRetention: string;
  
  // Appointments
  appointmentsTitle: string;
  bookAppointment: string;
  scheduledDate: string;
  appointmentType: string;
  trialFitting: string;
  measurementSession: string;
  deliveryPickup: string;
  noAppointmentsFound: string;
  
  // Inventory
  inventoryTitle: string;
  addItem: string;
  addInventoryItem: string;
  lowStockAlert: string;
  lowStockAlerts: string;
  quantity: string;
  adjustStock: string;
  
  // Public Catalogue & Gallery & Fabrics Extras
  publicCatalogueTitle: string;
  exploreDesigns: string;
  browseFabrics: string;
  whatsappInquiry: string;
  addNewFabric: string;
  allFabrics: string;
  searchFabrics: string;
  noFabricsFound: string;
  orderWithMaterial: string;
  enquireAvailability: string;
  addNewDesign: string;
  allCategories: string;
  categoryBlouse: string;
  categoryNeck: string;
  categorySleeve: string;
  searchDesigns: string;
  noDesignsFound: string;
  viewProfile: string;
  unitInches: string;
  unitCm: string;
  
  // Common
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  confirm: string;
  loading: string;
  actions: string;
  date: string;
  rupees: string;
  whatsappMessage: string;
}

export const translations: Record<Language, Translations> = {
  kn: {
    appName: "ಸ್ಟಿಚ್ಲೀ — ನನ್ನ ಟೈಲರಿಂಗ್ ಖಾತೆ",
    appTagline: "ಬುದ್ಧಿವಂತ ಬಹುಭಾಷಾ ಟೈಲರಿಂಗ್ & ಬೊಟಿಕ್ ನಿರ್ವಹಣೆ",
    demoBadge: "ತೀರ್ಪುಗಾರರ ಡೆಮೋ ಮೋಡ್ (Judge Demo)",
    demoNotice: "ಪ್ರತ್ಯೇಕ ಡೆಮೋ ಖಾತೆಯಲ್ಲಿದೆ. ನೈಜ ಗ್ರಾಹಕರ ಮಾಹಿತಿಗೆ ಯಾವುದೇ ಧಕ್ಕೆಯಿಲ್ಲ.",
    
    navDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    navOrders: "ಆರ್ಡರ್‌ಗಳು",
    navNewOrder: "ಹೊಸ ಆರ್ಡರ್",
    navCustomers: "ಗ್ರಾಹಕರು",
    navDeliveries: "ವಿತರಣೆಗಳು",
    navExpenses: "ಖರ್ಚುಗಳು",
    navReports: "ವರದಿಗಳು",
    navVoiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
    navGallery: "ವಿನ್ಯಾಸ ಗ್ಯಾಲರಿ",
    navFabrics: "ಫ್ಯಾಬ್ರಿಕ್ಸ್",
    navAppointments: "ಟ್ರಯಲ್ ಭೇಟಿಗಳು",
    navMeasurements: "ಅಳತೆಗಳು ಮತ್ತು ಫಿಟ್ಟಿಂಗ್ಸ್",
    navInventory: "ದಾಸ್ತಾನು (Inventory)",
    navInsights: "ಸ್ಮಾರ್ಟ್ ಒಳನೋಟಗಳು",
    navPublicCatalog: "ಗ್ರಾಹಕರ ಶೋಕೇಸ್",
    navLogout: "ಲಾಗ್‌ಔಟ್",
    navGroupBusiness: "ವ್ಯಾಪಾರ (Business)",
    navGroupStudio: "ಸ್ಟುಡಿಯೋ (Studio)",
    navGroupManagement: "ನಿರ್ವಹಣೆ (Management)",
    navGroupSettings: "ಖಾತೆ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್",
    
    authTitle: "ಸ್ಟಿಚ್ಲೀ ಲಾಗಿನ್",
    authSubtitle: "ನಿಮ್ಮ ಬೊಟಿಕ್ ಹಾಗೂ ಟೈಲರಿಂಗ್ ವ್ಯಾಪಾರವನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಿ",
    username: "ಬಳಕೆದಾರರ ಹೆಸರು (Username)",
    password: "ಪಾಸ್‌ವರ್ಡ್ (Password)",
    confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ಪುನರಾವರ್ತಿಸಿ",
    passwordMismatch: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ",
    signUpTitle: "ಹೊಸ ಬೊಟಿಕ್ ಖಾತೆ ತೆರೆಯಿರಿ",
    signInTitle: "ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ",
    alreadyRegistered: "ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ? ಲಾಗಿನ್ ಆಗಿ",
    createNewAccount: "ಹೊಸ ಖಾತೆ ಬೇಕೇ? ಇಲ್ಲಿ ನೋಂದಾಯಿಸಿ",
    shopName: "ಟೈಲರಿಂಗ್ ಅಂಗಡಿ / ಬೊಟಿಕ್ ಹೆಸರು",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    loginButton: "ಲಾಗಿನ್ ಆಗಿ",
    registerButton: "ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ",
    demoButtonTitle: "ನ್ಯಾಯಾಧೀಶರ ಡೆಮೋ ಲಾಗಿನ್ (Judge Demo Login)",
    demoButtonSubtitle: "ಒಂದು ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಮಾದರಿ ಗ್ರಾಹಕರು ಮತ್ತು ಆರ್ಡರ್‌ಗಳ ಸಹಿತ ಪರೀಕ್ಷಿಸಿ",
    dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ? ಹೊಸ ಖಾತೆ ರಚಿಸಿ",
    alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ? ಲಾಗಿನ್ ಆಗಿ",
    registerTitle: "ಹೊಸ ಬೊಟಿಕ್ ನೋಂದಣಿ",
    
    todayReceived: "ಇಂದು ಬಂದ ಹಣ",
    todayExpenses: "ಇಂದಿನ ಖರ್ಚು",
    todayNetCash: "ಇಂದಿನ ನಿವ್ವಳ ನಗದು",
    totalOutstanding: "ಬರಬೇಕಾದ ಬಾಕಿ ಹಣ",
    activeOrders: "ಪ್ರಗತಿಯಲ್ಲಿರುವ ಆರ್ಡರ್‌ಗಳು",
    readyForDelivery: "ವಿತರಣೆಗೆ ಸಿದ್ಧವಿರುವ ಬಟ್ಟೆಗಳು",
    revenueChartTitle: "ಮಾಸಿಕ ಆದಾಯ ಹಾಗೂ ವೆಚ್ಚ",
    ordersChartTitle: "ಆರ್ಡರ್ ಸ್ಥಿತಿಗಳ ವಿಶ್ಲೇಷಣೆ",
    recentOrdersTitle: "ಇತ್ತೀಚಿನ ಆರ್ಡರ್‌ಗಳು",
    viewAll: "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ",
    quickActions: "ತ್ವರಿತ ಕಾರ್ಯಗಳು",
    
    orderId: "ಆರ್ಡರ್ ಸಂಖ್ಯೆ",
    customerName: "ಗ್ರಾಹಕರ ಹೆಸರು",
    customerPhone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    customerAddress: "ವಿಳಾಸ / ಸ್ಥಳ",
    garments: "ಬಟ್ಟೆಗಳು",
    pricingMode: "ಬೆಲೆ ಲೆಕ್ಕ ವಿಧಾನ",
    totalAmount: "ಒಟ್ಟು ಮೊತ್ತ",
    advancePaid: "ಮುಂಗಡ ಹಣ",
    balanceDue: "ಉಳಿದ ಬಾಕಿ",
    deliveryDate: "ಕೊಡುವ ದಿನಾಂಕ (Delivery)",
    orderStatus: "ಆರ್ಡರ್ ಸ್ಥಿತಿ",
    allOrders: "ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳು",
    createNewOrder: "ಹೊಸ ಆರ್ಡರ್ ನಮೂದಿಸಿ",
    garmentWisePricing: "ಪ್ರತಿ ಬಟ್ಟೆಗೆ ಪ್ರತ್ಯೇಕ ಬೆಲೆ",
    combinedPricing: "ಒಟ್ಟಾರೆ ಬೆಲೆ",
    addGarmentItem: "+ ಮತ್ತೊಂದು ಬಟ್ಟೆ ಸೇರಿಸಿ",
    designReference: "ವಿನ್ಯಾಸದ ವಿವರಣೆ (Design Reference)",
    fabricDetails: "ಫ್ಯಾಬ್ರಿಕ್ / ಬಟ್ಟೆಯ ವಿವರ",
    specialInstructions: "ವಿಶೇಷ ಸೂಚನೆಗಳು / ಹೊಲಿಗೆ ಶೈಲಿ",
    saveOrder: "ಆರ್ಡರ್ ಉಳಿಸಿ",
    orderCreatedSuccess: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ಸೃಷ್ಟಿಯಾಗಿದೆ!",
    
    statusNew: "ಹೊಸ ಆರ್ಡರ್",
    statusOrderReceived: "ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    statusMeasured: "ಅಳತೆ ಪಡೆಯಲಾಗಿದೆ",
    statusCutting: "ಕಟಿಂಗ್ ನಡೆಯುತ್ತಿದೆ",
    statusStitching: "ಹೊಲಿಗೆ ನಡೆಯುತ್ತಿದೆ",
    statusFinishing: "ಫಿನಿಶಿಂಗ್ / ಐರನಿಂಗ್",
    statusReady: "ಸಿದ್ಧವಾಗಿದೆ (Ready)",
    statusDelivered: "ಗ್ರಾಹಕರಿಗೆ ನೀಡಲಾಗಿದೆ",
    statusCancelled: "ರದ್ದುಪಡಿಸಲಾಗಿದೆ",
    
    garmentBlouse: "ಬ್ಲೌಸ್ (Blouse)",
    garmentChuridar: "ಚೂಡಿದಾರ್ / ಸಲ್ವಾರ್",
    garmentKurti: "ಕುರ್ತಿ / ಟಾಪ್",
    garmentSareeFalls: "ಸೀರೆ ಫಾಲ್ಸ್ / ಜಿಗ್ ಜ್ಯಾಗ್",
    garmentLehenga: "ಲೆಹೆಂಗಾ / ಲಂಗ",
    garmentGown: "ಗೌನ್ / ಫ್ರಾಕ್",
    garmentPant: "ಪ್ಯಾಂಟ್ / ಟ್ರೌಸರ್",
    garmentShirt: "ಶರ್ಟ್",
    garmentSuit: "ಸೂಟ್ / ಕೋಟ್",
    garmentSherwani: "ಶೇರ್ವಾನಿ",
    garmentAnarkali: "ಅನಾರ್ಕಲಿ ಸೂಟ್",
    garmentAlteration: "ಆಲ್ಟರೇಷನ್ (ತಿದ್ದುಪಡಿ)",
    garmentOther: "ಇತರೆ ವಸ್ತ್ರ",
    
    measurementsTitle: "ಗ್ರಾಹಕರ ಅಳತೆ ಪುಸ್ತಕ",
    newMeasurement: "ಹೊಸ ಅಳತೆ ದಾಖಲಿಸಿ",
    selectGarmentType: "ವಸ್ತ್ರದ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
    measurementUnit: "ಅಳತೆಯ ಮಾನ",
    inches: "ಇಂಚು (Inches)",
    cm: "ಸೆ.ಮೀ (cm)",
    chestBust: "ಎದೆ ಸುತ್ತಳತೆ (Chest/Bust)",
    waist: "ಸೊಂಟದ ಸುತ್ತಳತೆ (Waist)",
    hips: "ಸೀಟು / ಹಿಪ್ಸ್ (Hips)",
    length: "ಪೂರ್ಣ ಉದ್ದ (Full Length)",
    shoulder: "ಭುಜ (Shoulder)",
    frontNeckDepth: "ಮುಂಭಾಗದ ಕೊರಳು (Front Neck)",
    backNeckDepth: "ಹಿಂಭಾಗದ ಕೊರಳು (Back Neck)",
    sleeveLength: "ತೋಳಿನ ಉದ್ದ (Sleeve Length)",
    sleeveRound: "ತೋಳಿನ ಸುತ್ತಳತೆ (Sleeve Round)",
    armhole: "ಕಂಕುಳ ಸುತ್ತಳತೆ (Armhole)",
    crossBack: "ಬೆನ್ನಿನ ಅಗಲ (Cross Back)",
    inseam: "ಒಳ ಉದ್ದ (Inseam)",
    outseam: "ಹೊರ ಉದ್ದ (Outseam)",
    thigh: "ತೊಡೆಯ ಸುತ್ತಳತೆ (Thigh)",
    bottomFlare: "ಕೆಳಗಿನ ಅಗಲ (Bottom Flare)",
    collar: "ಕಾಲರ್ (Collar)",
    saveMeasurement: "ಅಳತೆ ಉಳಿಸಿ",
    savedMeasurementsForCustomer: "ಗ್ರಾಹಕರ ಉಳಿಸಿದ ಅಳತೆಗಳು",
    useThisMeasurement: "ಈ ಅಳತೆಯನ್ನು ಬಳಸಿ",
    
    customersTitle: "ಗ್ರಾಹಕರ ಪಟ್ಟಿ",
    searchCustomersPlaceholder: "ಹೆಸರು ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮೂಲಕ ಹುಡುಕಿ...",
    addNewCustomer: "ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಸೇರಿಸಿ",
    noCustomersFound: "ಯಾವುದೇ ಗ್ರಾಹಕರು ಕಂಡುಬಂದಿಲ್ಲ",
    customerHistory: "ಆರ್ಡರ್ ಇತಿಹಾಸ & ಪಾವತಿಗಳು",
    
    deliveriesTitle: "ವಿತರಣಾ ವೇಳಾಪಟ್ಟಿ (Deliveries)",
    todayDeliveries: "ಇಂದು ವಿತರಿಸಬೇಕಾದ ಬಟ್ಟೆಗಳು",
    upcomingDeliveries: "ಮುಂದಿನ 7 ದಿನಗಳ ವಿತರಣೆಗಳು",
    overdueDeliveries: "ದಿನಾಂಕ ಮೀರಿದ ಆರ್ಡರ್‌ಗಳು",
    markDelivered: "ವಿತರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    
    expensesTitle: "ಅಂಗಡಿಯ ಖರ್ಚುಗಳು (Expenses)",
    addExpense: "ಹೊಸ ಖರ್ಚು ದಾಖಲಿಸಿ",
    expenseCategory: "ಖರ್ಚಿನ ವಿಭಾಗ",
    expenseDescription: "ವಿವರಣೆ",
    expenseAmount: "ಮೊತ್ತ (₹)",
    
    voiceModalTitle: "ಬುದ್ಧಿವಂತ ಧ್ವನಿ ಸಹಾಯಕ (Voice Assistant)",
    voiceStatusListening: "ಆಲಿಸುತ್ತಿದೆ... ಮಾತನಾಡಿ",
    voiceStatusIdle: "ಮೈಕ್ ಒತ್ತಿ ಧ್ವನಿ ನೀಡಿ",
    voiceStatusProcessing: "ಧ್ವನಿಯನ್ನು ಪರಿವರ್ತಿಸಲಾಗುತ್ತಿದೆ...",
    voiceTranscriptLabel: "ಕೇಳಿಬಂದ ವಾಕ್ಯ:",
    voiceConfidence: "ನಿಖರತೆ",
    voiceParsedCardTitle: "ಗುರುತಿಸಲಾದ ಆರ್ಡರ್ ವಿವರಗಳು:",
    voiceSaveOrderBtn: "ಖಚಿತಪಡಿಸಿ & ಆರ್ಡರ್ ರಚಿಸಿ",
    voiceTryCommandsTitle: "ಹೀಗೆ ಹೇಳಿ ನೋಡಿ:",
    
    galleryTitle: "ಸ್ಟುಡಿಯೋ ವಿನ್ಯಾಸ ಗ್ಯಾಲರಿ",
    designCode: "ವಿನ್ಯಾಸ ಕೋಡ್",
    difficultyLevel: "ಹೊಲಿಗೆ ಸಂಕೀರ್ಣತೆ",
    applyToOrder: "ಈ ವಿನ್ಯಾಸದಲ್ಲಿ ಹೊಲಿಯಿರಿ",
    allDesigns: "ಎಲ್ಲಾ ಮಾದರಿಗಳು",
    blouses: "ಬ್ಲೌಸ್ ವಿನ್ಯಾಸಗಳು",
    necklines: "ಕೊರಳ ಮಾದರಿಗಳು",
    sleeves: "ತೋಳಿನ ಶೈಲಿಗಳು",
    
    fabricsTitle: "ಫ್ಯಾಬ್ರಿಕ್ ಕ್ಯಾಟಲಾಗ್ & ದರಗಳು",
    pricePerMeter: "ಮೀಟರ್‌ಗೆ ದರ",
    inStock: "ದಾಸ್ತಾನಿನಲ್ಲಿ ಲಭ್ಯ",
    outOfStock: "ಖಾಲಿಯಾಗಿದೆ",
    popularity: "ಜನಪ್ರಿಯತೆ",
    orderWithFabric: "ಈ ಫ್ಯಾಬ್ರಿಕ್‌ನೊಂದಿಗೆ ಆರ್ಡರ್ ಮಾಡಿ",
    
    insightsTitle: "ಸ್ಮಾರ್ಟ್ ವ್ಯವಹಾರ ಒಳನೋಟಗಳು",
    historicalActuals: "ನೈಜ ದಾಖಲಾದ ಇತಿಹಾಸ (Database Actuals)",
    predictiveProjections: "ಮುನ್ಸೂಚನೆ & ನಿರೀಕ್ಷಿತ ಆದಾಯ (Predictive Forecasts)",
    capacityUtilization: "ಸ್ಟುಡಿಯೋ ಕಾರ್ಯ ಸಾಮರ್ಥ್ಯ",
    nextMonthRevenue: "ಮುಂದಿನ ತಿಂಗಳ ಅಂದಾಜು ಆದಾಯ",
    clientRetention: "ಗ್ರಾಹಕರ ಮರುಭೇಟಿ ಪ್ರಮಾಣ",
    
    appointmentsTitle: "ಟ್ರಯಲ್ ಫಿಟ್ಟಿಂಗ್ & ಭೇಟಿಗಳು",
    bookAppointment: "ಹೊಸ ಭೇಟಿ ನಿಗದಿಪಡಿಸಿ",
    scheduledDate: "ದಿನಾಂಕ & ಸಮಯ",
    appointmentType: "ಭೇಟಿಯ ಉದ್ದೇಶ",
    trialFitting: "ಮೊದಲ ಟ್ರಯಲ್ ಫಿಟ್ಟಿಂಗ್",
    measurementSession: "ಅಳತೆ ಪಡೆಯುವಿಕೆ",
    deliveryPickup: "ಅಂತಿಮ ವಿತರಣೆ",
    noAppointmentsFound: "ಯಾವುದೇ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    
    inventoryTitle: "ಟೈಲರಿಂಗ್ ಸಾಮಗ್ರಿಗಳ ದಾಸ್ತಾನು",
    addItem: "ಹೊಸ ಸಾಮಗ್ರಿ ಸೇರಿಸಿ",
    addInventoryItem: "ಹೊಸ ಸಾಮಗ್ರಿ ಸೇರಿಸಿ",
    lowStockAlert: "ಕಡಿಮೆ ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆ",
    lowStockAlerts: "ಕಡಿಮೆ ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆಗಳು",
    quantity: "ಪ್ರಮಾಣ",
    adjustStock: "ದಾಸ್ತಾನು ಬದಲಿಸಿ",
    
    publicCatalogueTitle: "ಬೊಟಿಕ್ ಸಂಗ್ರಹಣೆ (Customer Showcase)",
    exploreDesigns: "ಹೊಸ ವಿನ್ಯಾಸಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    browseFabrics: "ಫ್ಯಾಬ್ರಿಕ್ ಆಯ್ಕೆಗಳು",
    whatsappInquiry: "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ",
    addNewFabric: "+ ಹೊಸ ಫ್ಯಾಬ್ರಿಕ್ ಸೇರಿಸಿ",
    allFabrics: "ಎಲ್ಲಾ ಫ್ಯಾಬ್ರಿಕ್ಸ್",
    searchFabrics: "ಫ್ಯಾಬ್ರಿಕ್ ಹುಡುಕಿ...",
    noFabricsFound: "ಯಾವುದೇ ಫ್ಯಾಬ್ರಿಕ್ ಕಂಡುಬಂದಿಲ್ಲ",
    orderWithMaterial: "ಈ ಮೆಟೀರಿಯಲ್‌ನೊಂದಿಗೆ ಆರ್ಡರ್ ಮಾಡಿ",
    enquireAvailability: "ಲಭ್ಯತೆ ವಿಚಾರಿಸಿ (WhatsApp)",
    addNewDesign: "+ ಹೊಸ ವಿನ್ಯಾಸ ಸೇರಿಸಿ",
    allCategories: "ಎಲ್ಲಾ ವಿಭಾಗಗಳು",
    categoryBlouse: "ಬ್ಲೌಸ್ ಮಾದರಿಗಳು",
    categoryNeck: "ನೆಕ್ ವಿನ್ಯಾಸಗಳು",
    categorySleeve: "ಸ್ಲೀವ್ ಶೈಲಿಗಳು",
    searchDesigns: "ವಿನ್ಯಾಸ ಹುಡುಕಿ...",
    noDesignsFound: "ಯಾವುದೇ ವಿನ್ಯಾಸ ಕಂಡುಬಂದಿಲ್ಲ",
    viewProfile: "ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ",
    unitInches: "ಇಂಚು (Inches)",
    unitCm: "ಸೆಂಟಿಮೀಟರ್ (cm)",
    
    cancel: "ರದ್ದುಮಾಡಿ",
    save: "ಉಳಿಸಿ",
    delete: "ಅಳಿಸಿ",
    edit: "ತಿದ್ದಿ",
    confirm: "ಖಚಿತಪಡಿಸಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    actions: "ಕ್ರಮಗಳು",
    date: "ದಿನಾಂಕ",
    rupees: "₹",
    whatsappMessage: "ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ"
  },
  
  en: {
    appName: "Stitchly — Boutique & Tailoring Studio",
    appTagline: "Smart Multilingual Tailoring & Boutique Management Platform",
    demoBadge: "Judge Evaluation Demo Mode",
    demoNotice: "Running in an isolated sandbox. Production data is completely protected.",
    
    navDashboard: "Dashboard",
    navOrders: "Orders",
    navNewOrder: "New Order",
    navCustomers: "Customers",
    navDeliveries: "Deliveries",
    navExpenses: "Expenses",
    navReports: "Analytics",
    navVoiceAssistant: "Voice Assistant",
    navGallery: "Design Studio",
    navFabrics: "Fabrics",
    navAppointments: "Fittings & Trials",
    navMeasurements: "Measurements & Fittings",
    navInventory: "Inventory & Stock",
    navInsights: "Smart Insights",
    navPublicCatalog: "Client Showcase",
    navLogout: "Sign Out",
    navGroupBusiness: "Business",
    navGroupStudio: "Studio",
    navGroupManagement: "Management",
    navGroupSettings: "Settings & Profile",
    
    authTitle: "Welcome to Stitchly",
    authSubtitle: "Commercial bespoke tailoring & boutique studio platform",
    username: "Username / Mobile",
    password: "Password",
    confirmPassword: "Confirm Password",
    passwordMismatch: "Passwords do not match",
    signUpTitle: "Register Your Boutique Studio",
    signInTitle: "Sign In to Your Studio",
    alreadyRegistered: "Already registered? Sign in here",
    createNewAccount: "New boutique? Create your account",
    shopName: "Boutique / Studio Name",
    phone: "Mobile Phone Number",
    loginButton: "Sign In",
    registerButton: "Create Boutique Account",
    demoButtonTitle: "Judge Demo Login (Instant Access)",
    demoButtonSubtitle: "Pre-loaded with realistic customers, bridal orders, measurements, and financials",
    dontHaveAccount: "Don't have an account? Register now",
    alreadyHaveAccount: "Already registered? Sign in here",
    registerTitle: "Register Your Boutique Studio",
    
    todayReceived: "Today's Receipts",
    todayExpenses: "Today's Expenses",
    todayNetCash: "Net Cash Flow",
    totalOutstanding: "Total Receivables",
    activeOrders: "Active In-Production",
    readyForDelivery: "Ready for Pickup",
    revenueChartTitle: "Revenue & Expense Trends",
    ordersChartTitle: "Order Production Stages",
    recentOrdersTitle: "Recent Boutique Orders",
    viewAll: "View All",
    quickActions: "Quick Actions",
    
    orderId: "Order #",
    customerName: "Customer Name",
    customerPhone: "Phone Number",
    customerAddress: "Delivery Address / Area",
    garments: "Garment Items",
    pricingMode: "Billing Mode",
    totalAmount: "Total Value",
    advancePaid: "Advance Deposit",
    balanceDue: "Balance Due",
    deliveryDate: "Due Date",
    orderStatus: "Production Stage",
    allOrders: "All Client Orders",
    createNewOrder: "Create Client Order",
    garmentWisePricing: "Itemized Garment Pricing",
    combinedPricing: "Package / Combined Pricing",
    addGarmentItem: "+ Add Another Garment",
    designReference: "Design & Neckline Specs",
    fabricDetails: "Fabric & Material Details",
    specialInstructions: "Custom Tailoring Instructions",
    saveOrder: "Confirm & Save Order",
    orderCreatedSuccess: "Order has been successfully registered!",
    
    statusNew: "New Booking",
    statusOrderReceived: "Order Received",
    statusMeasured: "Measured",
    statusCutting: "Pattern & Cutting",
    statusStitching: "In Stitching",
    statusFinishing: "Finishing & Pressing",
    statusReady: "Ready for Pickup",
    statusDelivered: "Completed & Delivered",
    statusCancelled: "Cancelled",
    
    garmentBlouse: "Bridal / Designer Blouse",
    garmentChuridar: "Churidar / Salwar Kameez",
    garmentKurti: "Kurti / Designer Top",
    garmentSareeFalls: "Saree Falls & Hemming",
    garmentLehenga: "Lehenga & Choli Set",
    garmentGown: "Evening Gown / Dress",
    garmentPant: "Trousers / Cigarette Pants",
    garmentShirt: "Formal / Casual Shirt",
    garmentSuit: "Two-Piece / Three-Piece Suit",
    garmentSherwani: "Royal Sherwani",
    garmentAnarkali: "Floor Length Anarkali",
    garmentAlteration: "Garment Alterations",
    garmentOther: "Custom Outfit",
    
    measurementsTitle: "Digital Measurement Register",
    newMeasurement: "Record New Measurement",
    selectGarmentType: "Garment Category",
    measurementUnit: "Measurement Unit",
    inches: "Inches (in)",
    cm: "Centimeters (cm)",
    chestBust: "Chest / Bust",
    waist: "Natural Waist",
    hips: "Seat / Hips",
    length: "Full Garment Length",
    shoulder: "Shoulder to Shoulder",
    frontNeckDepth: "Front Neck Depth",
    backNeckDepth: "Back Neck Depth",
    sleeveLength: "Sleeve Length",
    sleeveRound: "Sleeve Round / Bicep",
    armhole: "Armhole Circumference",
    crossBack: "Cross Back Width",
    inseam: "Inseam Length",
    outseam: "Outseam Length",
    thigh: "Thigh Circumference",
    bottomFlare: "Hem Flare / Leg Opening",
    collar: "Collar Band",
    saveMeasurement: "Save Measurement Profile",
    savedMeasurementsForCustomer: "Saved Profiles for this Customer",
    useThisMeasurement: "Autofill from Profile",
    
    customersTitle: "Client Directory",
    searchCustomersPlaceholder: "Search by customer name or phone number...",
    addNewCustomer: "Add New Client",
    noCustomersFound: "No clients found matching your search",
    customerHistory: "Order History & Balances",
    
    deliveriesTitle: "Delivery Schedule & Deadlines",
    todayDeliveries: "Due for Delivery Today",
    upcomingDeliveries: "Upcoming in Next 7 Days",
    overdueDeliveries: "Overdue Deadlines",
    markDelivered: "Mark as Delivered",
    
    expensesTitle: "Operational Expenses",
    addExpense: "Log Studio Expense",
    expenseCategory: "Expense Category",
    expenseDescription: "Item Description",
    expenseAmount: "Amount (₹)",
    
    voiceModalTitle: "Smart Multilingual Voice Assistant",
    voiceStatusListening: "Listening... Please speak now",
    voiceStatusIdle: "Tap microphone to begin speaking",
    voiceStatusProcessing: "Parsing speech into order data...",
    voiceTranscriptLabel: "Captured Audio Transcript:",
    voiceConfidence: "Parser Confidence",
    voiceParsedCardTitle: "Structured Order Draft:",
    voiceSaveOrderBtn: "Review & Create Order",
    voiceTryCommandsTitle: "Sample Voice Commands:",
    
    galleryTitle: "Design Studio & Pattern Catalogue",
    designCode: "Design Ref",
    difficultyLevel: "Tailoring Complexity",
    applyToOrder: "Use for New Order",
    allDesigns: "All Designs",
    blouses: "Blouse Patterns",
    necklines: "Neckline Styles",
    sleeves: "Sleeve Cuts",
    
    fabricsTitle: "Curated Fabric Catalogue",
    pricePerMeter: "Price per meter",
    inStock: "In Stock",
    outOfStock: "Sold Out",
    popularity: "Popularity Rank",
    orderWithFabric: "Order with this Material",
    
    insightsTitle: "Smart Business Intelligence",
    historicalActuals: "Verified Financial Records (Historical)",
    predictiveProjections: "AI Algorithmic Projections (Forecast)",
    capacityUtilization: "Studio Workload Capacity",
    nextMonthRevenue: "Estimated Next Month Yield",
    clientRetention: "Repeat Client Retention",
    
    appointmentsTitle: "Trial Fittings & Studio Appointments",
    bookAppointment: "Schedule Appointment",
    scheduledDate: "Date & Time",
    appointmentType: "Appointment Type",
    trialFitting: "Bespoke Trial Fitting",
    measurementSession: "Measurement Consultation",
    deliveryPickup: "Client Handover / Pickup",
    noAppointmentsFound: "No appointments scheduled",
    
    inventoryTitle: "Tailoring Haberdashery & Inventory",
    addItem: "Add Stock Item",
    addInventoryItem: "Add Stock Item",
    lowStockAlert: "Low Stock Warning",
    lowStockAlerts: "Low Stock Alerts",
    quantity: "Stock on Hand",
    adjustStock: "Adjust Quantity",
    
    publicCatalogueTitle: "Boutique Showcase for Clients",
    exploreDesigns: "Browse Design Patterns",
    browseFabrics: "Explore Luxury Fabrics",
    whatsappInquiry: "Inquire via WhatsApp",
    addNewFabric: "+ Add New Fabric",
    allFabrics: "All Fabrics",
    searchFabrics: "Search fabrics...",
    noFabricsFound: "No fabrics found",
    orderWithMaterial: "Order with this Material",
    enquireAvailability: "Enquire Availability (WhatsApp)",
    addNewDesign: "+ Add New Design",
    allCategories: "All Categories",
    categoryBlouse: "Blouse Patterns",
    categoryNeck: "Neck Designs",
    categorySleeve: "Sleeve Styles",
    searchDesigns: "Search designs...",
    noDesignsFound: "No designs found",
    viewProfile: "View Profile",
    unitInches: "Inches (in)",
    unitCm: "Centimeters (cm)",
    
    cancel: "Cancel",
    save: "Save Changes",
    delete: "Delete",
    edit: "Edit",
    confirm: "Confirm",
    loading: "Loading data...",
    actions: "Actions",
    date: "Date",
    rupees: "₹",
    whatsappMessage: "Send WhatsApp Receipt"
  },
  
  hi: {
    appName: "स्टिचली — बुटीक और टेलरिंग खाता",
    appTagline: "स्मार्ट बहुभाषी टेलरिंग और बुटीक प्रबंधन प्लेटफ़ॉर्म",
    demoBadge: "जज मूल्यांकन डेमो मोड (Judge Demo)",
    demoNotice: "यह एक अलग डेमो खाता है। वास्तविक डेटा पूरी तरह सुरक्षित है।",
    
    navDashboard: "डैशबोर्ड",
    navOrders: "ऑर्डर सूची",
    navNewOrder: "नया ऑर्डर",
    navCustomers: "ग्राहक",
    navDeliveries: "डिलीवरी",
    navExpenses: "दुकान के खर्चे",
    navReports: "एनालिटिक्स व रिपोर्ट",
    navVoiceAssistant: "वॉयस असिस्टेंट",
    navGallery: "डिज़ाइन गैलरी",
    navFabrics: "फैब्रिक्स",
    navAppointments: "ट्रायल फिटिंग",
    navMeasurements: "नाप व फिटिंग्स (Measurements)",
    navInventory: "स्टॉक सामग्री (Inventory)",
    navInsights: "स्मार्ट इंसाइट्स",
    navPublicCatalog: "ग्राहक शोकेस",
    navLogout: "लॉगआउट",
    navGroupBusiness: "व्यापार (Business)",
    navGroupStudio: "स्टूडियो (Studio)",
    navGroupManagement: "प्रबंधन (Management)",
    navGroupSettings: "सेटिंग्स व प्रोफ़ाइल",
    
    authTitle: "स्टिचली में स्वागत है",
    authSubtitle: "अपनी बुटीक और टेलरिंग का संपूर्ण प्रबंधन करें",
    username: "यूज़रनेम (Username)",
    password: "पासवर्ड (Password)",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    passwordMismatch: "पासवर्ड मेल नहीं खा रहे हैं",
    signUpTitle: "नई बुटीक का पंजीकरण करें",
    signInTitle: "अपने खाते में साइन इन करें",
    alreadyRegistered: "पहले से पंजीकृत हैं? साइन इन करें",
    createNewAccount: "नया खाता चाहिए? यहाँ रजिस्टर करें",
    shopName: "बुटीक / टेलरिंग शॉप का नाम",
    phone: "मोबाइल नंबर",
    loginButton: "साइन इन करें",
    registerButton: "नया खाता बनाएं",
    demoButtonTitle: "जज डेमो लॉगिन (Instant Judge Access)",
    demoButtonSubtitle: "एक क्लिक में नमूना ग्राहकों, ऑर्डरों और नाप के साथ जांचें",
    dontHaveAccount: "खाता नहीं है? नया खाता बनाएं",
    alreadyHaveAccount: "पहले से खाता है? साइन इन करें",
    registerTitle: "नई बुटीक का पंजीकरण",
    
    todayReceived: "आज की कुल प्राप्तियां",
    todayExpenses: "आज का कुल खर्च",
    todayNetCash: "आज का शुद्ध नकद (Net Cash)",
    totalOutstanding: "कुल बकाया राशि (Receivables)",
    activeOrders: "प्रगति में ऑर्डर (In Production)",
    readyForDelivery: "डिलीवरी के लिए तैयार",
    revenueChartTitle: "मासिक आय और खर्च रुझान",
    ordersChartTitle: "ऑर्डर उत्पादन स्थिति",
    recentOrdersTitle: "हालिया ऑर्डर",
    viewAll: "सभी देखें",
    quickActions: "त्वरित कार्य",
    
    orderId: "ऑर्डर संख्या",
    customerName: "ग्राहक का नाम",
    customerPhone: "फ़ोन नंबर",
    customerAddress: "पता / क्षेत्र",
    garments: "कपड़े",
    pricingMode: "बिलिंग मोड",
    totalAmount: "कुल राशि",
    advancePaid: "अग्रिम भुगतान (Advance)",
    balanceDue: "बकाया राशि (Balance)",
    deliveryDate: "डिलीवरी की तारीख",
    orderStatus: "ऑर्डर की स्थिति",
    allOrders: "सभी ऑर्डर",
    createNewOrder: "नया ऑर्डर दर्ज करें",
    garmentWisePricing: "प्रति कपड़े अलग मूल्य",
    combinedPricing: "संयुक्त / पैकेज मूल्य",
    addGarmentItem: "+ एक और कपड़ा जोड़ें",
    designReference: "डिज़ाइन और नेकलाइन विवरण",
    fabricDetails: "कपड़े का प्रकार और विवरण",
    specialInstructions: "सिलाई के विशेष निर्देश",
    saveOrder: "ऑर्डर सुरक्षित करें",
    orderCreatedSuccess: "ऑर्डर सफलतापूर्वक दर्ज कर लिया गया!",
    
    statusNew: "नया ऑर्डर",
    statusOrderReceived: "ऑर्डर प्राप्त हुआ",
    statusMeasured: "नाप ले लिया गया",
    statusCutting: "कटिंग जारी है",
    statusStitching: "सिलाई चल रही है",
    statusFinishing: "फिनिशिंग / प्रेसिंग",
    statusReady: "तैयार है (Ready for Pickup)",
    statusDelivered: "डिलीवर कर दिया गया",
    statusCancelled: "रद्द किया गया",
    
    garmentBlouse: "ब्लाउज़ (Designer Blouse)",
    garmentChuridar: "चूड़ीदार / सलवार सूट",
    garmentKurti: "कुर्ती / टॉप",
    garmentSareeFalls: "साड़ी फॉल्स और पिको",
    garmentLehenga: "लहंगा और चोली",
    garmentGown: "गाउन / फ्रॉक",
    garmentPant: "पैंट / ट्राउज़र",
    garmentShirt: "शर्ट",
    garmentSuit: "कोट / पैंट सूट",
    garmentSherwani: "शेरवानी",
    garmentAnarkali: "अनारकली सूट",
    garmentAlteration: "अल्टरेशन (सुधार)",
    garmentOther: "अन्य पोशाक",
    
    measurementsTitle: "डिजिटल नाप पुस्तिका",
    newMeasurement: "नया नाप दर्ज करें",
    selectGarmentType: "पोशाक का प्रकार चुनें",
    measurementUnit: "नाप की इकाई",
    inches: "इंच (Inches)",
    cm: "सेमी (Centimeters)",
    chestBust: "सीना / बस्ट (Chest)",
    waist: "कमर (Waist)",
    hips: "कूल्हा / हिप्स (Hips)",
    length: "पूरी लंबाई (Length)",
    shoulder: "कंधा (Shoulder)",
    frontNeckDepth: "आगे का गला (Front Neck)",
    backNeckDepth: "पीछे का गला (Back Neck)",
    sleeveLength: "आस्तीन की लंबाई (Sleeve Length)",
    sleeveRound: "आस्तीन की गोलाई (Sleeve Round)",
    armhole: "मुड्ढा / कांख (Armhole)",
    crossBack: "पीठ की चौड़ाई (Cross Back)",
    inseam: "अंदर की लंबाई (Inseam)",
    outseam: "बाहर की लंबाई (Outseam)",
    thigh: "जांघ की गोलाई (Thigh)",
    bottomFlare: "घेरा / बॉटम (Flare)",
    collar: "कॉलर (Collar)",
    saveMeasurement: "नाप सुरक्षित करें",
    savedMeasurementsForCustomer: "ग्राहक के सुरक्षित नाप",
    useThisMeasurement: "इस नाप का उपयोग करें",
    
    customersTitle: "ग्राहक निर्देशिका",
    searchCustomersPlaceholder: "नाम या फ़ोन नंबर से खोजें...",
    addNewCustomer: "नया ग्राहक जोड़ें",
    noCustomersFound: "कोई ग्राहक नहीं मिला",
    customerHistory: "ऑर्डर इतिहास और भुगतान",
    
    deliveriesTitle: "डिलीवरी समय सारणी",
    todayDeliveries: "आज की डिलीवरी",
    upcomingDeliveries: "अगले 7 दिनों में डिलीवरी",
    overdueDeliveries: "तारीख बीत चुके ऑर्डर",
    markDelivered: "डिलीवर चिह्नित करें",
    
    expensesTitle: "दुकान के खर्चे",
    addExpense: "नया खर्च जोड़ें",
    expenseCategory: "खर्च की श्रेणी",
    expenseDescription: "खर्च का विवरण",
    expenseAmount: "राशि (₹)",
    
    voiceModalTitle: "स्मार्ट बहुभाषी वॉयस असिस्टेंट",
    voiceStatusListening: "सुन रहा हूँ... बोलिए",
    voiceStatusIdle: "बोलने के लिए माइक दबाएं",
    voiceStatusProcessing: "आवाज को प्रोसेस किया जा रहा है...",
    voiceTranscriptLabel: "सुना गया वाक्य:",
    voiceConfidence: "सटीकता",
    voiceParsedCardTitle: "पहचाना गया ऑर्डर विवरण:",
    voiceSaveOrderBtn: "पुष्टि करें और ऑर्डर बनाएं",
    voiceTryCommandsTitle: "ऐसे बोलकर देखें:",
    
    galleryTitle: "डिज़ाइन स्टूडियो और पैटर्न",
    designCode: "डिज़ाइन कोड",
    difficultyLevel: "सिलाई की जटिलता",
    applyToOrder: "इस डिज़ाइन का ऑर्डर बनाएं",
    allDesigns: "सभी डिज़ाइन",
    blouses: "ब्लाउज़ पैटर्न",
    necklines: "गले के प्रकार",
    sleeves: "आस्तीन डिज़ाइन",
    
    fabricsTitle: "फैब्रिक कैटलॉग व दरें",
    pricePerMeter: "प्रति मीटर दर",
    inStock: "उपलब्ध है",
    outOfStock: "समाप्त",
    popularity: "लोकप्रियता",
    orderWithFabric: "इस कपड़े के साथ ऑर्डर करें",
    
    insightsTitle: "स्मार्ट व्यापार विश्लेषण",
    historicalActuals: "वास्तविक ऐतिहासिक आँकड़े",
    predictiveProjections: "भविष्यवाणी व अनुमानित आय",
    capacityUtilization: "दुकान की कार्य क्षमता",
    nextMonthRevenue: "अगले महीने की अनुमानित आय",
    clientRetention: "ग्राहक वापसी दर",
    
    appointmentsTitle: "ट्रायल फिटिंग व मुलाक़ातें",
    bookAppointment: "नया समय तय करें",
    scheduledDate: "तारीख और समय",
    appointmentType: "मुलाक़ात का प्रकार",
    trialFitting: "ट्रायल फिटिंग",
    measurementSession: "नाप परामर्श",
    deliveryPickup: "डिलीवरी हैंडओवर",
    noAppointmentsFound: "कोई अपॉइंटमेंट नहीं मिला",
    
    inventoryTitle: "सिलाई सामग्री व धागे",
    addItem: "नई सामग्री जोड़ें",
    addInventoryItem: "नई सामग्री जोड़ें",
    lowStockAlert: "कम स्टॉक चेतावनी",
    lowStockAlerts: "कम स्टॉक चेतावनी",
    quantity: "उपलब्ध मात्रा",
    adjustStock: "स्टॉक बदलें",
    
    publicCatalogueTitle: "बुटीक ग्राहक शोकेस",
    exploreDesigns: "डिज़ाइन कैटलॉग देखें",
    browseFabrics: "शानदार फैब्रिक्स देखें",
    whatsappInquiry: "व्हाट्सएप पूछताछ",
    addNewFabric: "+ नया कपड़ा जोड़ें",
    allFabrics: "सभी कपड़े",
    searchFabrics: "कपड़ा खोजें...",
    noFabricsFound: "कोई कपड़ा नहीं मिला",
    orderWithMaterial: "इस सामग्री के साथ ऑर्डर करें",
    enquireAvailability: "उपलब्धता पूछें (WhatsApp)",
    addNewDesign: "+ नया डिज़ाइन जोड़ें",
    allCategories: "सभी श्रेणियां",
    categoryBlouse: "ब्लाउज पैटर्न",
    categoryNeck: "नेक डिज़ाइन",
    categorySleeve: "स्लीव शैलियाँ",
    searchDesigns: "डिज़ाइन खोजें...",
    noDesignsFound: "कोई डिज़ाइन नहीं मिला",
    viewProfile: "प्रोफाइल देखें",
    unitInches: "इंच (Inches)",
    unitCm: "सेंटीमीटर (cm)",
    
    cancel: "रद्द करें",
    save: "सुरक्षित करें",
    delete: "हटाएं",
    edit: "संपादित करें",
    confirm: "पुष्टि करें",
    loading: "डेटा लोड हो रहा है...",
    actions: "कार्य",
    date: "तारीख",
    rupees: "₹",
    whatsappMessage: "व्हाट्सएप रसीद भेजें"
  }
};
