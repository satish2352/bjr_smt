import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { contact } from '../../data/content';
import { useLang } from '../../context/LanguageContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Contact() {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', topic: 'general', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', phone: '', topic: 'general', message: '' });
  };

  const topics = [
    { v: 'general', mr: 'सर्वसाधारण', en: 'General' },
    { v: 'auction', mr: 'लिलाव', en: 'Auction' },
    { v: 'scheme', mr: 'योजना', en: 'Scheme' },
    { v: 'token', mr: 'टोकन', en: 'Token' },
  ];

  return (
    <section id="contact" className="py-10 lg:py-14">
      <div className="container-x px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div {...fadeUp(0)} className="mb-6">
          <p className="section-eyebrow mb-2">
            {lang === 'mr' ? 'संपर्क · Contact Us' : 'Contact Us'}
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold text-forest-900 ${
            lang === 'mr' ? 'font-marathi leading-[1.45]' : 'font-display leading-tight'
          }`}>
            {lang === 'mr' ? 'आम्हाला भेट द्या किंवा संपर्क साधा' : 'Visit Our Office or Send an Enquiry'}
          </h2>
          <div className="h-[3px] mt-2 w-24 rounded-full bg-gradient-to-r from-harvest-400 to-transparent" />
          <p className="text-sm text-ink-500 mt-2">Visit our office or send a quick enquiry</p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Contact info + branches + map */}
          <div className="lg:col-span-5 space-y-5">
            {/* Contact details glass card */}
            <motion.div {...fadeUp(0.1)} className="bg-white rounded-2xl border border-ink-100 overflow-hidden shadow-soft">
              <div className={`bg-gradient-to-r from-forest-900 to-forest-800 text-white px-5 py-3.5 text-sm font-semibold ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {lang === 'mr' ? 'कार्यालय माहिती / Office Details' : 'Office Details'}
              </div>
              <div className="divide-y divide-ink-50">
                <ContactRow icon={MapPin} labelMr="पत्ता" labelEn="Address" lang={lang} valueMr={contact.primaryAddressMr} valueEn={contact.primaryAddressEn} />
                <ContactRow icon={Phone} labelMr="दूरध्वनी" labelEn="Phone" lang={lang} href={`tel:${contact.phone}`} valueEn={contact.phone} />
                <ContactRow icon={Mail} labelMr="ईमेल" labelEn="Email" lang={lang} href={`mailto:${contact.emails[0]}`} valueEn={contact.emails[0]} />
                <ContactRow icon={Clock} labelMr="वेळ" labelEn="Hours" lang={lang} valueMr={contact.hoursMr} valueEn={contact.hoursEn} />
              </div>
            </motion.div>

            {/* Branch offices */}
            <motion.div {...fadeUp(0.15)} className="bg-white rounded-2xl border border-ink-100 overflow-hidden shadow-soft">
              <div className={`bg-gradient-to-r from-forest-900 to-forest-800 text-white px-5 py-3.5 text-sm font-semibold ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
                {lang === 'mr' ? 'शाखा कार्यालये / Branch Offices' : 'Branch Offices'}
              </div>
              <ul className="divide-y divide-ink-50">
                {contact.branches.map((b, i) => (
                  <li key={i} className="px-5 py-4 flex items-start gap-3 hover:bg-forest-50/50 transition-colors">
                    <span className="mt-0.5 h-7 w-7 rounded-full bg-harvest-100 border border-harvest-200 text-harvest-800 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold text-ink-900 ${lang === 'mr' ? 'font-marathi' : ''}`}>
                        {lang === 'mr' ? b.mr : b.en}
                      </p>
                      <p className="font-marathi text-xs text-ink-500 mt-0.5">{b.addr}</p>
                      <a href={`tel:${b.phone}`} className="inline-flex items-center gap-1 text-xs text-forest-700 hover:text-forest-900 hover:underline mt-1 transition-colors">
                        <Phone className="h-3 w-3" />
                        {b.phone}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Map */}
            <motion.div {...fadeUp(0.2)} className="rounded-2xl overflow-hidden shadow-soft aspect-[5/4] border border-ink-100">
              <iframe
                title="Nandgaon location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=74.55%2C20.27%2C74.72%2C20.42&layer=mapnik&marker=20.3083%2C74.6500"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: Enquiry form glass card */}
          <motion.form
            {...fadeUp(0.12)}
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-2xl border border-ink-100 overflow-hidden shadow-card"
          >
            <div className={`bg-gradient-to-r from-forest-900 to-forest-800 text-white px-5 py-3.5 text-sm font-semibold ${lang === 'mr' ? 'font-marathi' : 'font-display'}`}>
              {lang === 'mr' ? 'विचारणा फॉर्म / Enquiry Form' : 'Enquiry Form'}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField labelMr="पूर्ण नाव" labelEn="Full name" lang={lang} name="name" type="text" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                <FormField labelMr="मोबाईल / ईमेल" labelEn="Phone or email" lang={lang} name="phone" type="text" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
              </div>

              {/* Topic pills */}
              <div>
                <label className="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">
                  <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'विषय' : 'Topic'}</span>
                  {lang === 'mr' && ' · Topic'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((tp) => (
                    <button
                      type="button"
                      key={tp.v}
                      onClick={() => setForm({ ...form, topic: tp.v })}
                      className={`text-sm px-4 py-2 rounded-full border transition-all duration-200 font-medium ${
                        form.topic === tp.v
                          ? 'bg-forest-800 text-white border-forest-800 shadow-glow-green'
                          : 'bg-white border-ink-200 text-ink-700 hover:bg-forest-50 hover:border-forest-300'
                      }`}
                    >
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>
                        {lang === 'mr' ? tp.mr : tp.en}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2">
                  <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'संदेश' : 'Message'}</span>
                  {lang === 'mr' && ' · Message'}
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  placeholder={lang === 'mr' ? 'आपली विचारणा थोडक्यात सांगा…' : 'Briefly describe your enquiry…'}
                  className="w-full border border-ink-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/15 resize-none transition bg-ink-50/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitted}
                  className={`btn-primary ${submitted ? 'opacity-80' : ''}`}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? 'पाठवले!' : 'Sent!'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span className={lang === 'mr' ? 'font-marathi' : ''}>
                        {lang === 'mr' ? 'पाठवा' : 'Send Enquiry'}
                      </span>
                      {lang === 'mr' && <span className="text-xs opacity-70">· Send</span>}
                    </>
                  )}
                </button>
                <p className="text-xs text-ink-400">
                  By submitting you agree to be contacted by APMC Nandgaon staff.
                </p>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, labelMr, labelEn, valueMr, valueEn, href, lang }) {
  const content = (
    <div className="flex items-start gap-3 px-5 py-4">
      <span className="grid place-items-center h-8 w-8 rounded-lg bg-forest-50 border border-forest-100 text-forest-700 shrink-0">
        <Icon className="h-4 w-4" />
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-xs text-ink-400 mb-0.5 ${lang === 'mr' ? 'font-marathi' : ''}`}>
          {lang === 'mr' ? labelMr : labelEn}
        </p>
        {valueMr && lang === 'mr' && (
          <p className="font-marathi text-sm text-ink-900 leading-snug">{valueMr}</p>
        )}
        {valueEn && (
          <p className="text-sm text-ink-700 break-words">{valueEn}</p>
        )}
        {lang === 'en' && valueMr && !valueEn && (
          <p className="text-sm text-ink-700 break-words">{valueMr}</p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:bg-forest-50 transition-colors">
        {content}
      </a>
    );
  }
  return <div>{content}</div>;
}

function FormField({ labelMr, labelEn, lang, name, type, value, onChange, required }) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2">
        <span className={lang === 'mr' ? 'font-marathi' : ''}>{lang === 'mr' ? labelMr : labelEn}</span>
        {lang === 'mr' && ` · ${labelEn}`}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full border border-ink-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/15 transition bg-ink-50/30"
      />
    </label>
  );
}
