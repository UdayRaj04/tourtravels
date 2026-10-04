import React, { useState } from 'react';
import { Heart, AlertCircle, CheckCircle2, Users, Shield, Phone } from 'lucide-react';

const SeniorReadiness = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);

  const assessmentSteps = [
    {
      id: 'basic_info',
      title: 'Basic Information',
      questions: [
        {
          id: 'age',
          question: 'What is your age?',
          type: 'select',
          options: [
            { value: '60-65', label: '60-65 years', score: 3 },
            { value: '66-70', label: '66-70 years', score: 2 },
            { value: '71-75', label: '71-75 years', score: 1 },
            { value: '76+', label: '76+ years', score: 0 }
          ]
        },
        {
          id: 'mobility',
          question: 'How would you describe your mobility?',
          type: 'select',
          options: [
            { value: 'excellent', label: 'Excellent - I walk/exercise regularly', score: 3 },
            { value: 'good', label: 'Good - I can walk moderate distances', score: 2 },
            { value: 'fair', label: 'Fair - I need occasional rest', score: 1 },
            { value: 'limited', label: 'Limited - I use walking aids', score: 0 }
          ]
        }
      ]
    },
    {
      id: 'health_conditions',
      title: 'Health Assessment',
      questions: [
        {
          id: 'chronic_conditions',
          question: 'Do you have any chronic health conditions?',
          type: 'multiselect',
          options: [
            { value: 'diabetes', label: 'Diabetes', score: -1 },
            { value: 'hypertension', label: 'High Blood Pressure', score: -1 },
            { value: 'heart', label: 'Heart Conditions', score: -2 },
            { value: 'respiratory', label: 'Respiratory Issues', score: -2 },
            { value: 'arthritis', label: 'Arthritis/Joint Problems', score: -1 },
            { value: 'none', label: 'None of the above', score: 2 }
          ]
        },
        {
          id: 'altitude_experience',
          question: 'Have you traveled to high altitudes before?',
          type: 'select',
          options: [
            { value: 'yes_comfortable', label: 'Yes, and felt comfortable', score: 2 },
            { value: 'yes_some_issues', label: 'Yes, but had some difficulties', score: 1 },
            { value: 'no_but_fit', label: 'No, but I am physically fit', score: 1 },
            { value: 'no_concerns', label: 'No, and I have health concerns', score: 0 }
          ]
        }
      ]
    },
    {
      id: 'travel_experience',
      title: 'Travel Experience',
      questions: [
        {
          id: 'pilgrimage_experience',
          question: 'How experienced are you with pilgrimage travel?',
          type: 'select',
          options: [
            { value: 'very_experienced', label: 'Very experienced - Multiple pilgrimages', score: 2 },
            { value: 'some_experience', label: 'Some experience - 2-3 pilgrimages', score: 1 },
            { value: 'limited', label: 'Limited - 1 pilgrimage', score: 1 },
            { value: 'first_time', label: 'This will be my first pilgrimage', score: 0 }
          ]
        },
        {
          id: 'group_travel',
          question: 'Do you prefer to travel with family/companions?',
          type: 'select',
          options: [
            { value: 'always', label: 'Always travel with family', score: 2 },
            { value: 'prefer', label: 'Prefer to travel with others', score: 1 },
            { value: 'comfortable_alone', label: 'Comfortable traveling alone', score: 1 },
            { value: 'must_have_companion', label: 'Must have a companion', score: 0 }
          ]
        }
      ]
    },
    {
      id: 'special_needs',
      title: 'Special Considerations',
      questions: [
        {
          id: 'dietary_restrictions',
          question: 'Do you have any dietary restrictions or special food needs?',
          type: 'multiselect',
          options: [
            { value: 'diabetic_diet', label: 'Diabetic diet requirements', score: -1 },
            { value: 'low_salt', label: 'Low salt diet', score: -1 },
            { value: 'vegetarian', label: 'Strict vegetarian', score: 0 },
            { value: 'easy_digest', label: 'Need easily digestible food', score: -1 },
            { value: 'no_restrictions', label: 'No special dietary needs', score: 1 }
          ]
        },
        {
          id: 'accommodation_needs',
          question: 'What type of accommodation do you prefer?',
          type: 'select',
          options: [
            { value: 'luxury', label: 'Luxury hotels with all amenities', score: 2 },
            { value: 'comfortable', label: 'Comfortable mid-range hotels', score: 1 },
            { value: 'basic_clean', label: 'Basic but clean accommodation', score: 0 },
            { value: 'budget', label: 'Budget accommodation is fine', score: -1 }
          ]
        }
      ]
    }
  ];

  const handleResponse = (questionId, value, isMultiselect = false) => {
    if (isMultiselect) {
      const currentValues = responses[questionId] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      setResponses({ ...responses, [questionId]: newValues });
    } else {
      setResponses({ ...responses, [questionId]: value });
    }
  };

  const calculateScore = () => {
    let totalScore = 0;
    assessmentSteps.forEach(step => {
      step.questions.forEach(question => {
        const response = responses[question.id];
        if (question.type === 'multiselect' && response) {
          response.forEach(value => {
            const option = question.options.find(opt => opt.value === value);
            if (option) totalScore += option.score;
          });
        } else if (response) {
          const option = question.options.find(opt => opt.value === response);
          if (option) totalScore += option.score;
        }
      });
    });
    return totalScore;
  };

  const getRecommendation = (score) => {
    if (score >= 8) {
      return {
        level: 'excellent',
        color: 'green',
        title: 'Excellent Readiness',
        message: 'You appear to be well-prepared for pilgrimage travel. You can consider all types of pilgrimage trips.',
        recommendations: [
          'You can choose any of our pilgrimage packages',
          'Consider our premium packages for maximum comfort',
          'High altitude trips like Char Dham are suitable for you',
          'You may enjoy slightly adventurous itineraries'
        ]
      };
    } else if (score >= 4) {
      return {
        level: 'good',
        color: 'blue',
        title: 'Good Readiness',
        message: 'You are reasonably prepared for pilgrimage travel with some considerations.',
        recommendations: [
          'Choose standard or premium packages for better comfort',
          'Inform us about any health conditions for proper arrangements',
          'Consider traveling with family or in groups',
          'High altitude trips are possible with medical clearance'
        ]
      };
    } else if (score >= 0) {
      return {
        level: 'moderate',
        color: 'yellow',
        title: 'Moderate Readiness',
        message: 'You can enjoy pilgrimage travel with proper planning and support.',
        recommendations: [
          'Choose our senior citizen friendly packages',
          'Mandatory medical checkup before travel',
          'Travel with family members or caregivers',
          'Consider ground transportation over air travel',
          'Book premium accommodation for better facilities'
        ]
      };
    } else {
      return {
        level: 'needs_support',
        color: 'red',
        title: 'Needs Additional Support',
        message: 'You can still enjoy pilgrimage travel with extra care and medical supervision.',
        recommendations: [
          'Consult your doctor before booking',
          'Choose our specially designed senior packages',
          'Travel with medical companion or family caregiver',
          'Consider shorter duration trips initially',
          'Book luxury accommodation with medical facilities nearby',
          'Avoid high altitude destinations unless medically cleared'
        ]
      };
    }
  };

  const nextStep = () => {
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = assessmentSteps[currentStep];
  const score = calculateScore();
  const recommendation = getRecommendation(score);

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        <div className="text-center mb-8">
          <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Assessment Results</h2>
          <p className="text-gray-600">Based on your responses, here's our recommendation</p>
        </div>

        <div className={`p-6 rounded-xl border-2 mb-8 ${
          recommendation.color === 'green' ? 'bg-green-50 border-green-200' :
          recommendation.color === 'blue' ? 'bg-blue-50 border-blue-200' :
          recommendation.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
          'bg-red-50 border-red-200'
        }`}>
          <div className="flex items-center mb-4">
            {recommendation.color === 'green' && <CheckCircle2 className="w-8 h-8 text-green-500 mr-3" />}
            {recommendation.color === 'blue' && <Shield className="w-8 h-8 text-blue-500 mr-3" />}
            {recommendation.color === 'yellow' && <AlertCircle className="w-8 h-8 text-yellow-500 mr-3" />}
            {recommendation.color === 'red' && <AlertCircle className="w-8 h-8 text-red-500 mr-3" />}
            <div>
              <h3 className="text-2xl font-bold text-gray-800">{recommendation.title}</h3>
              <p className="text-gray-600">Score: {score} points</p>
            </div>
          </div>
          <p className="text-gray-700 mb-4">{recommendation.message}</p>
        </div>

        <div className="mb-8">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">Our Recommendations:</h4>
          <div className="space-y-3">
            {recommendation.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {recommendation.level === 'needs_support' && (
          <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-8">
            <h5 className="font-semibold text-red-800 mb-2">Important Medical Advisory:</h5>
            <p className="text-red-700 text-sm">
              Please consult with your healthcare provider before booking any pilgrimage trip. 
              Our travel advisors will work with you to create a safe and comfortable travel experience.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h5 className="font-semibold text-blue-800 mb-2 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Recommended Trip Types:
            </h5>
            <ul className="text-blue-700 text-sm space-y-1">
              {recommendation.level === 'excellent' && (
                <>
                  <li>• All pilgrimage packages</li>
                  <li>• High altitude trips (Char Dham)</li>
                  <li>• Adventure-friendly itineraries</li>
                </>
              )}
              {recommendation.level === 'good' && (
                <>
                  <li>• Standard and Premium packages</li>
                  <li>• Group travel packages</li>
                  <li>• Moderate altitude destinations</li>
                </>
              )}
              {(recommendation.level === 'moderate' || recommendation.level === 'needs_support') && (
                <>
                  <li>• Senior citizen special packages</li>
                  <li>• Luxury accommodation packages</li>
                  <li>• Shorter duration trips</li>
                  <li>• Ground transportation preferred</li>
                </>
              )}
            </ul>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
            <h5 className="font-semibold text-orange-800 mb-2 flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Next Steps:
            </h5>
            <ul className="text-orange-700 text-sm space-y-1">
              <li>• Call our senior travel specialists</li>
              <li>• Discuss specific health requirements</li>
              <li>• Get personalized package recommendations</li>
              <li>• Arrange medical support if needed</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setShowResults(false);
              setCurrentStep(0);
              setResponses({});
            }}
            className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            Take Assessment Again
          </button>
          <button
            onClick={() => alert('Our travel advisor will contact you soon!')}
            className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Speak to Travel Advisor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="mb-8 text-center">
        <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Senior Citizen Readiness Assessment</h2>
        <p className="text-gray-600">Let us help determine the best pilgrimage options for you</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Step {currentStep + 1} of {assessmentSteps.length}</span>
          <span>{Math.round(((currentStep + 1) / assessmentSteps.length) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-red-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / assessmentSteps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{currentStepData.title}</h3>
        
        <div className="space-y-6">
          {currentStepData.questions.map((question) => (
            <div key={question.id} className="bg-gray-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">{question.question}</h4>
              
              <div className="space-y-3">
                {question.options.map((option) => (
                  <label key={option.value} className="flex items-center cursor-pointer">
                    <input
                      type={question.type === 'multiselect' ? 'checkbox' : 'radio'}
                      name={question.id}
                      value={option.value}
                      checked={
                        question.type === 'multiselect'
                          ? (responses[question.id] || []).includes(option.value)
                          : responses[question.id] === option.value
                      }
                      onChange={() => handleResponse(question.id, option.value, question.type === 'multiselect')}
                      className="w-4 h-4 text-red-500 mr-3"
                    />
                    <span className="text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            currentStep === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gray-500 text-white hover:bg-gray-600'
          }`}
        >
          Previous
        </button>
        
        <button
          onClick={nextStep}
          className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
        >
          {currentStep === assessmentSteps.length - 1 ? 'Get Results' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default SeniorReadiness;