// faq.jsx
import { useState } from 'react';
import './faq.css';

const FAQ = () => {
  const [openItems, setOpenItems] = useState([]);

  const faqs = [
    {
      question: 'What are the best times to visit Rwanda?',
      answer: 'The best time to visit Rwanda is during the dry seasons from June to September and December to February. These periods offer pleasant weather for gorilla trekking and wildlife viewing, with fewer rains and clearer skies.'
    },
    {
      question: 'What do I need to get in touch with THE MUKUS LUXURY SAFARIS?',
      answer: 'You can reach us through our website, email, or phone.you can click BOOK NOW button to book your trip and our team will get back to you as soon as possible.'
    },
    {
      question: 'What transport services does your company offer for tourists in Rwanda?',
      answer: 'Our company specializes in tourist transport with options like private cars, shared shuttles, 4x4 vehicles for safaris, and motos for quick city rides. We are available 24/7 to ensure seamless travel, whether you are heading to national parks or urban areas.'
    },
    {
      question: 'Can your company provide transport to neighboring countries like Uganda and Tanzania?',
      answer: 'Yes, we offer cross-border transport services to Uganda and Tanzania, including guided transfers for safaris or cultural tours. As an international service, we handle your personal information such as passports and visas to facilitate smooth border crossings and enhance your tourism experience.'
    },
    {
      question: 'How can I book transport for gorilla trekking or park visits?',
      answer: 'Book easily through our 24/7 customer support. We provide specialized 4x4 vehicles for Volcanoes National Park and other sites like Akagera or Nyungwe. Share your passport details if needed for permits, and we will customize your itinerary for the best adventure.'
    },
    {
      question: 'Is your transport service available 24/7?',
      answer: 'Absolutely, our team is available around the clock for bookings, pickups, and emergencies. Whether it is an early morning airport transfer or a late-night ride from Lake Kivu, we are here to support your travel needs in Rwanda and beyond.'
    },
    {
      question: 'What personal information do I need to provide for international tourist transport?',
      answer: 'For trips to neighboring countries like Uganda or Tanzania, please provide details from your passport or other identification. This helps us manage border requirements efficiently, ensuring you can explore regional attractions without hassle while we maintain the highest standards of privacy and security.'
    }
  ];

  const toggleItem = (index) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Our team of experts is here to answer your questions, so you can plan your trip with confidence and enjoy the adventure.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question" 
                onClick={() => toggleItem(index)}
              >
                <span>{faq.question}</span>
                <span className={`arrow ${openItems.includes(index) ? 'rotated' : ''}`}>
                  ▼
                </span>
              </button>
              {openItems.includes(index) && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;