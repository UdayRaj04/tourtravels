import React, { useState } from 'react';
import { CheckCircle2, Circle, FileText, Download, AlertTriangle } from 'lucide-react';

const DocumentChecklist = () => {
  const [selectedTripType, setSelectedTripType] = useState('chardham');
  const [checkedDocuments, setCheckedDocuments] = useState({});

  const documentChecklists = {
    chardham: {
      title: "Char Dham Yatra Document Checklist",
      essential: [
        { id: 'aadhar', name: 'Aadhar Card (Original + 2 Photocopies)', description: 'Mandatory for registration' },
        { id: 'voter', name: 'Voter ID / Passport (Original + Photocopy)', description: 'Alternative ID proof' },
        { id: 'medical', name: 'Medical Certificate', description: 'From registered doctor (for senior citizens above 60)' },
        { id: 'passport_photos', name: '4 Passport Size Photographs', description: 'Recent colored photos' },
        { id: 'insurance', name: 'Travel Insurance', description: 'Recommended for high-altitude travel' }
      ],
      recommended: [
        { id: 'driving_license', name: 'Driving License', description: 'If planning to drive' },
        { id: 'emergency_contacts', name: 'Emergency Contact List', description: 'Family and local contacts' },
        { id: 'medication_list', name: 'Medication List', description: 'Current prescriptions and emergency medicines' },
        { id: 'bank_details', name: 'Bank Details', description: 'ATM cards and emergency cash' }
      ]
    },
    gujarat: {
      title: "Gujarat Pilgrimage Document Checklist",
      essential: [
        { id: 'govt_id', name: 'Government ID (Aadhar/Voter/Passport)', description: 'Any valid government ID' },
        { id: 'booking_confirmation', name: 'Hotel Booking Confirmations', description: 'All accommodation bookings' },
        { id: 'transport_tickets', name: 'Transport Tickets', description: 'Train/bus/flight tickets' },
        { id: 'contact_details', name: 'Contact Details', description: 'Local guide and emergency contacts' }
      ],
      recommended: [
        { id: 'travel_insurance', name: 'Travel Insurance', description: 'Comprehensive travel coverage' },
        { id: 'medical_records', name: 'Medical Records', description: 'If you have chronic conditions' },
        { id: 'permits', name: 'Special Permits', description: 'For restricted temple areas' },
        { id: 'cash_cards', name: 'Cash & Cards', description: 'Multiple payment options' }
      ]
    },
    nepal: {
      title: "Nepal Yatra Document Checklist",
      essential: [
        { id: 'passport', name: 'Valid Passport', description: 'At least 6 months validity remaining' },
        { id: 'visa', name: 'Nepal Visa', description: 'Tourist visa or visa on arrival' },
        { id: 'passport_photos_nepal', name: '2 Passport Size Photographs', description: 'For visa and permits' },
        { id: 'travel_insurance_nepal', name: 'Travel Insurance', description: 'Mandatory with Nepal coverage' },
        { id: 'return_tickets', name: 'Return Flight Tickets', description: 'Confirmed return journey' }
      ],
      recommended: [
        { id: 'permits_nepal', name: 'Temple Entry Permits', description: 'For specific temples in Nepal' },
        { id: 'currency', name: 'Currency Exchange', description: 'INR to NPR exchange receipts' },
        { id: 'emergency_contacts_nepal', name: 'Embassy Contact Details', description: 'Indian Embassy in Nepal' },
        { id: 'health_certificate', name: 'Health Certificate', description: 'COVID vaccination certificate' }
      ]
    }
  };

  const toggleDocument = (docId) => {
    setCheckedDocuments(prev => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };

  const getCompletionRate = () => {
    const currentList = documentChecklists[selectedTripType];
    const totalDocs = currentList.essential.length + currentList.recommended.length;
    const checkedDocs = Object.values(checkedDocuments).filter(Boolean).length;
    return Math.round((checkedDocs / totalDocs) * 100);
  };

  const downloadPDF = () => {
    // Simulate PDF download
    alert('PDF checklist will be downloaded with your checked items marked!');
  };

  const currentChecklist = documentChecklists[selectedTripType];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <FileText className="w-16 h-16 text-orange-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Document Checklist</h2>
        <p className="text-gray-600">Ensure you have all required documents for your pilgrimage</p>
      </div>

      {/* Trip Type Selection */}
      <div className="mb-8">
        <label className="block text-lg font-semibold text-gray-700 mb-3">
          Select Your Trip Type:
        </label>
        <div className="flex flex-wrap gap-4">
          {Object.entries(documentChecklists).map(([key, list]) => (
            <button
              key={key}
              onClick={() => setSelectedTripType(key)}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedTripType === key
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 bg-gray-100 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-gray-700">Completion Progress</span>
          <span className="text-2xl font-bold text-orange-500">{getCompletionRate()}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-orange-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${getCompletionRate()}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">{currentChecklist.title}</h3>
        
        {/* Essential Documents */}
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-red-600 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Essential Documents
          </h4>
          <div className="space-y-4">
            {currentChecklist.essential.map((doc) => (
              <div
                key={doc.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  checkedDocuments[doc.id]
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                onClick={() => toggleDocument(doc.id)}
              >
                <div className="flex items-start">
                  {checkedDocuments[doc.id] ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 mt-1 mr-3 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h5 className={`font-semibold ${
                      checkedDocuments[doc.id] ? 'text-green-700' : 'text-gray-800'
                    }`}>
                      {doc.name}
                    </h5>
                    <p className="text-gray-600 text-sm mt-1">{doc.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Documents */}
        <div className="mb-8">
          <h4 className="text-xl font-semibold text-blue-600 mb-4">
            Recommended Documents
          </h4>
          <div className="space-y-4">
            {currentChecklist.recommended.map((doc) => (
              <div
                key={doc.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  checkedDocuments[doc.id]
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
                onClick={() => toggleDocument(doc.id)}
              >
                <div className="flex items-start">
                  {checkedDocuments[doc.id] ? (
                    <CheckCircle2 className="w-6 h-6 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 mt-1 mr-3 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h5 className={`font-semibold ${
                      checkedDocuments[doc.id] ? 'text-blue-700' : 'text-gray-800'
                    }`}>
                      {doc.name}
                    </h5>
                    <p className="text-gray-600 text-sm mt-1">{doc.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={downloadPDF}
          className="flex-1 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center"
        >
          <Download className="w-5 h-5 mr-2" />
          Download PDF Checklist
        </button>
        <button
          onClick={() => setCheckedDocuments({})}
          className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
        >
          Reset Checklist
        </button>
      </div>

      {/* Tips */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h5 className="font-semibold text-blue-800 mb-2">Pro Tips:</h5>
        <ul className="text-blue-700 text-sm space-y-1">
          <li>• Keep photocopies separate from originals</li>
          <li>• Scan all documents and store digitally</li>
          <li>• Carry documents in waterproof pouches</li>
          <li>• Share document copies with family members</li>
        </ul>
      </div>
    </div>
  );
};

export default DocumentChecklist;