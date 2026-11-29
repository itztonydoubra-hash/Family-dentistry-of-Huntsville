import { useState, useRef, useEffect } from 'react';
import { X, Send, AlertTriangle, Smile } from 'lucide-react';
import { practice } from '../../data/practice';

interface Msg { id: string; role: 'bot' | 'user'; text: string; }

function respond(input: string): string {
  const q = input.toLowerCase();

  if (/hello|hi |hey|good/i.test(q))
    return `Hi there! 👋 I'm the Family Dentistry of Huntsville assistant.\n\nI can help with general questions about our services, hours, location and booking.\n\n⚠️ I cannot provide clinical advice. For any health concerns, please call us at **${practice.contact.phone}**.`;

  if (/emergency|urgent|pain|abscess|broken|knocked/i.test(q))
    return `🚨 **Dental Emergency**\n\nPlease call us immediately at **${practice.contact.phone}** — we reserve same-day emergency slots.\n\nFor life-threatening emergencies, call **911** or go to the nearest ER.\n\nAfter hours: Call our main number and follow the voicemail instructions for emergency guidance.`;

  if (/hour|open|clos|when/i.test(q))
    return `🕐 **Office Hours**\n\n${practice.hours.map(h => `**${h.day}:** ${h.hours}`).join('\n')}\n\n*[PLACEHOLDER: Verify exact hours with practice before launch]*`;

  if (/address|location|where|direction|map|park/i.test(q))
    return `📍 **Our Location**\n\n**Family Dentistry of Huntsville**\n${practice.address.full}\n\nWe're located in Huntsville, TX. [PLACEHOLDER: Add specific landmarks or directions.]\n\nGet directions: ${practice.address.mapsLink}`;

  if (/book|appoint|schedule|visit/i.test(q))
    return `📅 **Book an Appointment**\n\n• **Online:** Use our booking form at the top of the page or visit /contact\n• **Call us:** ${practice.contact.phone}\n• **Text us:** ${practice.contact.sms}\n\nNew patients are always welcome! Please mention if you're a new patient when you call.`;

  if (/insurance|coverage|accept|plan/i.test(q))
    return `🏥 **Insurance**\n\nWe accept most major dental insurance plans including:\n${practice.insurance.plans.map(p => `• ${p}`).join('\n')}\n\n*[PLACEHOLDER: Verify accepted plans with practice]*\n\nPlease call **${practice.contact.phone}** to verify your specific coverage before your appointment.`;

  if (/financ|payment|carecredi|cost|afford|pay/i.test(q))
    return `💳 **Financing & Payment**\n\nWe offer flexible payment options including:\n• Most major dental insurance\n• CareCredit financing\n• ${practice.financing.providers.join(', ')}\n\n*[PLACEHOLDER: Confirm all payment options with practice]*\n\nWe believe everyone deserves quality dental care. Call us at **${practice.contact.phone}** to discuss your options.`;

  if (/implant/i.test(q))
    return `🦷 **Dental Implants**\n\nWe offer comprehensive dental implant services — the gold standard for replacing missing teeth.\n\n• Permanent, natural-looking results\n• Preserves jawbone\n• Can last a lifetime\n• Full process: 3–6 months\n\nLearn more: /services/dental-implants\nBook a consultation: ${practice.contact.phone}`;

  if (/whiten/i.test(q))
    return `✨ **Teeth Whitening**\n\nProfessional whitening supervised by our dental team:\n\n• In-office (1 hour) or take-home trays\n• Safe and effective\n• Long-lasting results\n\nLearn more: /services/teeth-whitening`;

  if (/sedat|anxious|nervous|afraid|fear/i.test(q))
    return `😴 **Sedation Dentistry**\n\nDon't let anxiety stop you from getting the care you need!\n\nWe offer sedation options for anxious patients:\n• Multiple procedures in one visit\n• Safe and closely monitored\n• [PLACEHOLDER: Confirm sedation types with practice]\n\nLearn more: /services/sedation-dentistry\nCall us: ${practice.contact.phone}`;

  if (/child|kid|baby|pediatric|teen|school/i.test(q))
    return `🌈 **Children's Dentistry**\n\nWe love seeing young smiles!\n\n• Fun, positive dental experiences\n• Age-appropriate gentle care\n• Recommended first visit: by age 1 or first tooth\n• Sealants and fluoride available\n\nLearn more: /services/pediatric-dentistry`;

  if (/clean|hygien|hygienist|scaling/i.test(q))
    return `🪥 **Dental Cleanings**\n\nProfessional cleanings are the foundation of good oral health:\n\n• Removes tartar your brush can't reach\n• Prevents gum disease\n• Recommended every 6 months\n• Check with your insurance for coverage\n\nLearn more: /services/dental-cleaning`;

  if (/xray|imaging|scan|3d|cbct/i.test(q))
    return `🔬 **Diagnostic Imaging**\n\nWe use state-of-the-art digital imaging:\n\n• Digital X-rays (up to 90% less radiation)\n• 3D Cone Beam CT for implant planning\n• Intraoral cameras\n\nLearn more: /services/diagnostic-imaging`;

  if (/new patient|first visit|register|join/i.test(q))
    return `👋 **New Patients**\n\nWelcome! Here's how to get started:\n\n1. Call **${practice.contact.phone}** or book online\n2. We'll send you a digital intake form\n3. Bring ID, insurance card and medication list\n4. Arrive 10–15 minutes early\n\nFull new patient info: /new-patients`;

  if (/hipaa|privacy|data|information/i.test(q))
    return `🔒 **Privacy & HIPAA**\n\nYour privacy is our priority:\n\n• We comply with HIPAA requirements\n• Patient information is never shared without consent\n• This chat collects no personal health information\n• See our HIPAA Notice of Privacy Practices: /hipaa-notice`;

  return `I'm here to help with general information about Family Dentistry of Huntsville!\n\nTry asking about:\n🦷 Our services\n📅 Booking an appointment\n🕐 Office hours\n📍 Our location\n🏥 Insurance & payment\n🚨 Dental emergencies\n\nOr reach us directly:\n📞 **${practice.contact.phone}**\n📧 **${practice.contact.email}**\n\n*I cannot provide clinical advice — for any health concern, please contact our dental team.*`;
}

const QUICK = ['Book appointment', 'Emergency help', 'Office hours', 'Dental implants', 'Do you accept insurance?'];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{
    id: '0', role: 'bot',
    text: `Hi! I'm the Family Dentistry of Huntsville assistant. 🦷\n\nI can help with general questions about our practice, services, hours and booking.\n\n⚠️ **This chat does not collect health information and cannot provide clinical advice.** For medical concerns, call **${practice.contact.phone}**.`,
  }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMsgs(m => [...m, { id: Date.now().toString(), role: 'user', text: t }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m, { id: (Date.now() + 1).toString(), role: 'bot', text: respond(t) }]);
      setTyping(false);
    }, 600 + Math.random() * 400);
  };

  const fmt = (text: string) => text.split('\n').map((line, i) => {
    if (!line.trim()) return <div key={i} className="h-1" />;
    const html = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return <p key={i} className="text-xs leading-relaxed my-0.5" dangerouslySetInnerHTML={{ __html: html }} />;
  });

  return (
    <>
      {/* Trigger */}
      <button onClick={() => setOpen(true)} className="chat-btn" aria-label="Open dental assistant">
        <Smile size={22} />
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 z-[70] w-80 md:w-96 bg-white shadow-float-lg flex flex-col overflow-hidden animate-scale-in max-h-[82vh]">
          {/* Header */}
          <div className="bg-crimson-700 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gold-500 flex items-center justify-center font-fredoka font-bold text-white text-lg">F</div>
              <div>
                <div className="text-white font-bold text-sm">Ask Us Anything</div>
                <div className="text-crimson-200 text-xs">Family Dentistry · Huntsville, TX</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors" aria-label="Close">
              <X size={18} />
            </button>
          </div>

          {/* HIPAA banner */}
          <div className="bg-amber-50 border-b border-amber-100 px-4 py-2 flex gap-2">
            <AlertTriangle size={12} className="text-amber-500 shrink-0 mt-0.5" />
            <p className="text-amber-700 text-[11px] leading-tight">
              General info only · No health data collected · Not clinical advice
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 max-h-72 bg-gray-50">
            {msgs.map(m => (
              <div key={m.id} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 shrink-0 flex items-center justify-center text-white text-xs font-bold ${m.role === 'bot' ? 'bg-crimson-700' : 'bg-gold-500'}`}>
                  {m.role === 'bot' ? '🦷' : 'U'}
                </div>
                <div className={`max-w-[86%] px-3.5 py-3 text-xs leading-relaxed ${m.role === 'bot' ? 'bg-white text-gray-800 shadow-sm' : 'bg-crimson-700 text-white'}`}>
                  {fmt(m.text)}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 bg-crimson-700 flex items-center justify-center text-white text-xs">🦷</div>
                <div className="bg-white px-4 py-3 shadow-sm flex gap-1 items-center">
                  {[0, 1, 2].map(i => <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />)}
                </div>
              </div>
            )}
            <div ref={bottom} />
          </div>

          {/* Quick questions */}
          {msgs.length <= 1 && (
            <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Quick Questions</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK.map(q => (
                  <button key={q} onClick={() => send(q)}
                    className="text-[11px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1.5 hover:border-crimson-700 hover:text-crimson-700 transition-colors font-medium">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input type="text" value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask a question..."
              className="flex-1 text-xs px-3 py-2.5 border border-gray-200 bg-gray-50 focus:outline-none focus:border-crimson-700 transition-colors"
              aria-label="Type your message" />
            <button onClick={() => send()} disabled={!input.trim()}
              className="w-9 h-9 bg-crimson-700 text-white flex items-center justify-center hover:bg-crimson-800 transition-colors disabled:opacity-40"
              aria-label="Send">
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
