import { useState, useRef, useEffect } from 'react';
import { practice } from '../../data/practice';

interface Message {
  id: number;
  role: 'bot' | 'user';
  text: string;
}

const quickChips = [
  'Book an appointment',
  'What are your hours?',
  'Where are you located?',
  'What services do you offer?',
  'Do you accept insurance?',
  'Dental emergency',
];

function respond(input: string): string {
  const q = input.toLowerCase().trim();

  if (/^(hi|hello|hey|good (morning|afternoon|evening)|howdy)/i.test(q)) {
    return `Hello! Welcome to ${practice.name}! 😊 I'm Dr. Smile, your virtual assistant. How can I help you today? You can ask me about our services, hours, location, or how to book an appointment.`;
  }

  if (/book|appointment|schedule|visit|see you|come in/i.test(q)) {
    return `We'd love to see you! 🗓️ To book an appointment:\n\n📞 **Call us:** ${practice.contact.phone}\n💻 **Online:** Use our booking form on the Contact page\n📱 **Text us:** ${practice.contact.sms}\n\nWe welcome new patients of all ages. Please let us know if you're a new or existing patient when you call!`;
  }

  if (/hour|open|close|schedule|when|day|time/i.test(q)) {
    const hoursText = practice.hours.map(h => `• ${h.day}: ${h.hours}`).join('\n');
    return `Our office hours are:\n\n${hoursText}\n\nPlease note these are placeholder hours — confirm with the practice before your visit!`;
  }

  if (/where|location|address|directions|find you|map/i.test(q)) {
    return `📍 We're located at:\n**${practice.address.full}**\nHuntsville, TX\n\nYou can find us on Google Maps at: ${practice.address.mapsLink}\n\nPlease call ahead to confirm our exact address: ${practice.contact.phone}`;
  }

  if (/service|offer|treat|provide|do you do|what can/i.test(q)) {
    return `We offer a comprehensive range of dental services:\n\n🦷 Dental Implants\n✨ Teeth Whitening\n🪥 Dental Cleanings\n😴 Sedation Dentistry\n💎 Cosmetic Dentistry\n🔬 Diagnostic Imaging\n🩺 General Dental Treatments\n🌈 Children's Dentistry\n\nVisit our Services page to learn more about each treatment!`;
  }

  if (/implant/i.test(q)) {
    return `🦷 **Dental Implants** are the gold standard for replacing missing teeth. We use state-of-the-art titanium implants that look, feel and function exactly like natural teeth.\n\n• Permanent, natural-looking result\n• Prevents jawbone loss\n• Can last a lifetime\n\nTo discuss implants for your situation, call us at ${practice.contact.phone} to schedule a consultation!`;
  }

  if (/whiten|bright|white/i.test(q)) {
    return `✨ **Professional Teeth Whitening** delivers dramatically better results than over-the-counter products!\n\n• Safe, supervised whitening\n• Custom-fitted trays\n• In-office or take-home options\n• Long-lasting results\n\nCall ${practice.contact.phone} to learn about our whitening options!`;
  }

  if (/clean|hygiene|scaling|polish/i.test(q)) {
    return `🪥 **Professional Dental Cleanings** are the cornerstone of good oral health.\n\n• Removes tartar your brush can't reach\n• Prevents gum disease\n• Brightens your smile\n• Recommended every 6 months\n\nBook your cleaning today: ${practice.contact.phone}`;
  }

  if (/sedat|anxious|anxiety|nervous|afraid|fear|scared/i.test(q)) {
    return `😴 **Sedation Dentistry** is available for patients who experience dental anxiety!\n\nWe offer safe, comfortable sedation options so you can receive the care you need without stress. We'll review your medical history to find the safest approach for you.\n\nCall ${practice.contact.phone} to discuss sedation options with our team.`;
  }

  if (/cosmet|veneer|bond|smile makeover/i.test(q)) {
    return `💎 **Cosmetic Dentistry** can transform your smile! We offer:\n\n• Teeth whitening\n• Porcelain veneers\n• Composite bonding\n• Smile makeovers\n• And more!\n\nBook a cosmetic consultation: ${practice.contact.phone}`;
  }

  if (/imaging|x.?ray|xray|scan|3d|cbct/i.test(q)) {
    return `🔬 **Diagnostic Imaging** — We use state-of-the-art digital X-rays and 3D cone beam imaging for precise diagnosis with up to 90% less radiation than traditional X-rays.\n\nThis technology allows us to detect problems early and plan treatments precisely. Ask us about our imaging technology at your next visit!`;
  }

  if (/child|kid|pediatric|baby|toddler|son|daughter/i.test(q)) {
    return `🌈 **Children's Dentistry** — We love seeing young patients! We provide gentle, fun and positive dental care for children of all ages.\n\nThe American Academy of Pediatric Dentistry recommends a child's first visit by their first birthday. Call to book your child's appointment: ${practice.contact.phone}`;
  }

  if (/insurance|coverage|plan|delta|cigna|metlife|aetna|bluecross|humana/i.test(q)) {
    return `💳 **Insurance** — Yes, we accept most major dental insurance plans!\n\nAccepted plans include (placeholder — verify with practice):\n${practice.insurance.plans.map(p => `• ${p}`).join('\n')}\n\nPlease call ${practice.contact.phone} to verify your specific coverage before your appointment.`;
  }

  if (/financ|payment|pay|carecredit|afford|cost|price/i.test(q)) {
    return `💰 **Financing & Payment** — We believe everyone deserves quality dental care!\n\n• We accept most major insurance plans\n• CareCredit financing available\n• ${practice.financing.note}\n\nContact us to discuss payment options: ${practice.contact.phone}`;
  }

  if (/emergency|urgent|broken|toothache|pain|bleeding|knocked|chipped/i.test(q)) {
    return `🚨 **Dental Emergency!**\n\n📞 **Call us immediately: ${practice.contact.phone}**\n\nWe reserve time each day for emergency patients. If this is after hours, call our main number and follow the voicemail instructions.\n\n⚠️ If you are experiencing a life-threatening emergency (difficulty breathing, severe swelling), call 911 immediately.`;
  }

  if (/licens|certif|qualif|board|credential|tsbde/i.test(q)) {
    return `✅ All our dental professionals are licensed by the **Texas State Board of Dental Examiners (TSBDE)**.\n\nYou can verify any dental license at: **tsbde.texas.gov**\n\nOur team credentials are displayed in our office and on our Team page. [PLACEHOLDER: Exact license numbers to be verified with practice.]`;
  }

  if (/complaint|problem|issue|unhappy|dissatisfied/i.test(q)) {
    return `We're sorry to hear you have a concern. Please contact us directly:\n\n📞 ${practice.contact.phone}\n✉️ ${practice.contact.email}\n\nIf you wish to file a formal complaint, you may contact the **Texas State Board of Dental Examiners** at tsbde.texas.gov.\n\nWe are committed to resolving all concerns promptly and professionally.`;
  }

  if (/new patient|first time|first visit|new here/i.test(q)) {
    return `🎉 **Welcome, new patient!** We're so glad you found us!\n\nFor your first visit, please bring:\n• Photo ID\n• Insurance card (if applicable)\n• List of current medications\n• Completed new patient forms\n\nArrive 10–15 minutes early. Call to book: ${practice.contact.phone}\n\nVisit our New Patients page for more information!`;
  }

  return `I'm not sure I understood that — here are some things I can help with:\n\n📅 Book an appointment\n🕐 Office hours\n📍 Location & directions\n🦷 Our services\n💳 Insurance & financing\n😴 Sedation dentistry\n👶 Children's dentistry\n🚨 Dental emergencies\n\nOr call us directly: **${practice.contact.phone}**`;
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'bot',
      text: `Hi! I'm Dr. Smile 🦷 — the virtual assistant for ${practice.name}. I can answer questions about our services, hours, location, and more!\n\nWhat can I help you with today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [chipsShown, setChipsShown] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', text: text.trim() };
    const botMsg: Message = { id: Date.now() + 1, role: 'bot', text: respond(text) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
    setChipsShown(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {/* Trigger button */}
      <button
        className="chat-trigger"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close assistant' : 'Open chat assistant'}
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12"/></svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-[90px] right-[22px] z-50 w-[340px] sm:w-[380px] rounded-2xl shadow-card-lg overflow-hidden animate-scale-in flex flex-col" style={{ maxHeight: '70vh' }}>
          {/* Header */}
          <div className="bg-crimson-section px-5 py-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">🦷</div>
              <div>
                <h3 className="text-white font-bold text-sm">Ask Dr. Smile</h3>
                <p className="text-white/60 text-xs">{practice.name}</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/60 text-xs">Online</span>
              </div>
            </div>
          </div>

          {/* HIPAA disclaimer */}
          <div className="bg-gold-50 border-b border-gold-200 px-4 py-2.5 flex-shrink-0">
            <p className="text-gold-800 text-xs leading-snug">
              ⚠️ <strong>General info only</strong> — not medical advice. No personal health info (PHI) is collected or stored. For medical concerns, please call us directly.
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-gray-50 px-4 py-4 space-y-3 hide-scroll">
            {messages.map(msg => (
              <div key={msg.id} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${msg.role === 'bot' ? 'bg-crimson-700 text-white' : 'bg-gold-500 text-white'}`}>
                  {msg.role === 'bot' ? '🦷' : 'U'}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-line ${msg.role === 'bot' ? 'bg-white text-charcoal shadow-sm rounded-tl-none' : 'bg-crimson-700 text-white rounded-tr-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick chips */}
            {chipsShown && messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {quickChips.map(chip => (
                  <button
                    key={chip}
                    onClick={() => send(chip)}
                    className="bg-white border border-crimson-200 text-crimson-700 text-xs px-3 py-1.5 rounded-full hover:bg-crimson-50 transition-colors font-medium shadow-sm"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex-shrink-0 bg-white border-t border-gray-100 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-xs text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-crimson-500 transition-all"
              aria-label="Chat message input"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-crimson-700 text-white flex items-center justify-center hover:bg-crimson-800 transition-colors disabled:opacity-40 flex-shrink-0"
              aria-label="Send message"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
