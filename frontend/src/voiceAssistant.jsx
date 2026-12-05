import React, { useState } from 'react';

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const getLang = () => {
    const lang = navigator.language || 'ta-IN';
    if (lang.startsWith('ta')) return 'ta-IN';
    if (lang.startsWith('te')) return 'te-IN';
    if (lang.startsWith('hi')) return 'hi-IN';
    return 'en-IN';
  };

  const getText = (key) => {
    const lang = getLang();
    const texts = {
      welcome: {
        'ta-IN': 'வணக்கம்! நான் க்ஷேத்ரா அசிஸ்டன்ட். இந்த வெப்சைட் எப்படி யூஸ் பண்றதுன்னு சொல்றேன்.',
        'te-IN': 'నమస్కారం! నేను క్షేత్ర అసిస్టెంట్. ఈ వెబ్‌సైట్ ఎలా వాడాలో చెబుతాను.',
        'hi-IN': 'नमस्ते! मैं क्षेत्र असिस्टेंट हूँ। इस वेबसाइट को कैसे इस्तेमाल करना है, बताता हूँ।',
        'en-IN': 'Hello! I am Kshetra Assistant. I will tell you how to use this website.'
      },
      howToUse: {
        'ta-IN': 'ஹோம் பேஜ்ல உங்க பண்ணை பத்தின தகவலை பார்க்கலாம். யூ ஆர் எல் செக்கரில் சந்தேகமான லிங்க் போட்டு பார்க்கலாம்.',
        'te-IN': 'హోమ్ పేజీలో మీ పొలం గురించి చూడవచ్చు. యూఆర్ఎల్ చెకర్‌లో అనుమానాస్పద లింక్ పెట్టి చూడవచ్చు.',
        'hi-IN': 'होम पेज पर आप अपने खेत की जानकारी देख सकते हैं। यूआरएल चेकर में संदिग्ध लिंक डालकर देख सकते हैं।',
        'en-IN': 'On the home page you can see your farm details. In URL checker you can check a suspicious link.'
      },
      whatIsThis: {
        'ta-IN': 'இது விவசாயிகளுக்கான சைபர் பாதுகாப்பு வெப்சைட். உங்க பண்ணையை ஆன்லைன் மோசடியில் இருந்து காக்கும்.',
        'te-IN': 'ఇది రైతుల కోసం సైబర్ భద్రత వెబ్‌సైట్. మీ పొలాన్ని ఆన్‌లైన్ మోసం నుండి కాపాడుతుంది.',
        'hi-IN': 'यह किसानों के लिए साइबर सुरक्षा वेबसाइट है। आपके खेत को ऑनलाइन धोखाधड़ी से बचाएगी।',
        'en-IN': 'This is a cyber safety website for farmers. It protects your farm from online fraud.'
      }
    };
    return texts[key][lang];
  };

  const speak = (text) => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = getLang();
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      speak(getText('welcome'));
    } else {
      setIsOpen(false);
      window.speechSynthesis.cancel();
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 9999, textAlign: 'right' }}>
      {isOpen && (
        <div style={{ background: 'white', color: '#0b1f16', padding: '14px', borderRadius: '14px', width: '260px', marginBottom: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
          <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>என்ன தெரிஞ்சுக்கணும்?</p>
          <button onClick={() => speak(getText('howToUse'))} style={{ display: 'block', width: '100%', marginBottom: '8px', padding: '8px', borderRadius: '8px', border: '1px solid #0b1f16', cursor: 'pointer' }}>
            Website எப்படி யூஸ் பண்றது?
          </button>
          <button onClick={() => speak(getText('whatIsThis'))} style={{ display: 'block', width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #0b1f16', cursor: 'pointer' }}>
            இந்த Website எதுக்கு?
          </button>
        </div>
      )}
      <img
        src="/logo.png"
        alt="Kshetra Assistant"
        onClick={handleClick}
        style={{ width: '70px', height: '70px', borderRadius: '50%', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.3)', border: '3px solid white' }}
      />
    </div>
  );
}