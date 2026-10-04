// WhatsApp integration utilities — Sonia Travels
const WHATSAPP_NUMBER = '918882027219';
const BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// Pre-defined message templates
export const whatsappMessages = {
  general: 'Namaste Sonia Travels, please share upcoming yatra packages from Delhi.',

  chardham: 'Hi, I am interested in Char Dham Yatra packages. Please share details and departure dates.',

  gujarat: 'Hi, I am interested in Gujarat pilgrimage packages. Please share details and departure dates.',

  nepal: 'Hi, I am interested in Nepal Yatra packages. Please share details and departure dates.',

  budgetEnquiry: (tripName, travelers, budget) =>
    `Hi, I estimated a budget of ₹${budget.toLocaleString('en-IN')} for ${travelers} people for ${tripName}. Please share available departure dates.`,

  toolsEnquiry: (toolName) =>
    `Hi, I used your ${toolName} tool and would like to discuss my pilgrimage plans. Please call me back.`,

  tripDetails: (tripName) =>
    `Hi, I am interested in ${tripName}. Please share detailed itinerary, inclusions, and next departure dates.`,

  seniorCitizenEnquiry: 'Hi, I am a senior citizen interested in your pilgrimage packages. Please share senior-friendly options with medical support.',

  customTrip: 'Hi, I would like to plan a custom pilgrimage trip. Please call me to discuss my requirements.',

  testimonialEnquiry: 'Hi, I saw your customer testimonials and would like to book a pilgrimage. Please share available packages.',

  blogEnquiry: (blogTitle) =>
    `Hi, I read your blog about "${blogTitle}" and would like to know more about the yatra. Please share details.`,
};

// Create WhatsApp URL with encoded message
export const createWhatsAppURL = (message) => {
  const encodedMessage = encodeURIComponent(message);
  return `${BASE_URL}?text=${encodedMessage}`;
};

// Quick message generators
export const getWhatsAppURL = (type, ...params) => {
  let message;

  if (typeof whatsappMessages[type] === 'function') {
    message = whatsappMessages[type](...params);
  } else {
    message = whatsappMessages[type] || whatsappMessages.general;
  }

  return createWhatsAppURL(message);
};

// Open WhatsApp in new tab
export const openWhatsApp = (message) => {
  const url = createWhatsAppURL(message);
  window.open(url, '_blank', 'noopener,noreferrer');
};

// React hook for WhatsApp functionality
export const useWhatsApp = () => {
  const sendMessage = (type, ...params) => {
    const url = getWhatsAppURL(type, ...params);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return { sendMessage, getWhatsAppURL };
};