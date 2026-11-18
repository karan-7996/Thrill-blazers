import React, { useState } from 'react';
import { Camera, Check, Film, Heart, Mail, MapPin, Phone, Upload } from 'lucide-react';
import { BRAND_CONTACT } from '../data/brandData';
import { ASSETS, TRIPS } from '../data/trips';
import { useApp } from '../context/AppContext';

const VadodaraMapEmbed: React.FC = () => (
  <div className="rounded-2xl overflow-hidden border border-[#E6E3DC] bg-white">
    <div className="px-5 py-3.5 border-b border-[#E6E3DC] flex items-center justify-between text-xs">
      <span className="font-semibold text-[#1A2126]">
        Thrill Blazers - An Adventurous Travel Company
      </span>
      <span className="font-mono text-[#5A656E]">Vadodara, Gujarat</span>
    </div>
    <iframe
      title="Thrill Blazers - An Adventurous Travel Company Map"
      src={`https://www.google.com/maps?q=${BRAND_CONTACT.mapCoords.lat},${BRAND_CONTACT.mapCoords.lng}&z=16&output=embed`}
      className="w-full h-72 border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
);

/* ---------------- CUSTOMIZE THRILL (/customize-thrill) ---------------- */
export const CustomizeThrillPage: React.FC = () => {
  const { showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    tripType: 'Trekking',
    name: '',
    mobile: '',
    email: '',
    location: '',
    travelers: '2',
    accommodation: 'Swiss Tents',
    transportation: 'By Road',
    date: '',
    budget: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Custom trip enquiry submitted! Our Vadodara trip planner will call you shortly.');
  };

  return (
    <div className="pt-[72px]">
      <section className="relative h-60 sm:h-72 bg-[#161C20] flex items-end overflow-hidden">
        <img
          src={ASSETS.kashmirLake}
          alt="Customize Thrill"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12171A]/90 via-[#12171A]/55 to-[#12171A]/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
            Customize Thrill
          </h1>
          <p className="text-base text-[#F5B700] font-semibold mt-1">You Dream it, We Make it</p>
          <p className="text-sm text-[#DCE2E7] mt-1">
            Send us your requirements and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3DC] p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                <p className="text-lg font-bold text-emerald-900 flex items-center gap-2">
                  <Check className="w-5 h-5" /> Custom Trip Request Received
                </p>
                <p className="text-sm text-emerald-800 leading-relaxed">
                  Thank you, <strong>{form.name}</strong>! We have received your{' '}
                  <strong>{form.tripType}</strong> request for{' '}
                  <strong>{form.location || 'your destination'}</strong> ({form.travelers}{' '}
                  travelers, {form.accommodation}, {form.transportation}). Our advisor will reach
                  out to {form.mobile} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-[#1A2126] text-white text-xs font-semibold"
                >
                  Plan Another Custom Trip
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* 1. Type of Trip: Trekking | Leisure | Honeymoon */}
                <div>
                  <label className="block text-xs font-semibold text-[#5A656E] mb-2">
                    Type of Trip *
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['Trekking', 'Leisure', 'Honeymoon'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, tripType: type })}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors ${
                          form.tripType === type
                            ? 'bg-[#1A2126] text-white border-[#1A2126]'
                            : 'bg-white text-[#1A2126] border-[#E6E3DC] hover:border-[#1A2126]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Name & 3. Mobile No */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Mobile No *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 96 247 247 96"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                </div>

                {/* 4. Email & 5. Enter Location Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Enter Location Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Spiti Valley, Ladakh, Kashmir, Thailand"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                </div>

                {/* 6. How many travelers are you? (1, 2, 3, 4, 5) & 7. Select Accommodation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      How many travelers are you?
                    </label>
                    <select
                      value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm bg-white"
                    >
                      {['1', '2', '3', '4', '5', '6+ (Group / Corporate)'].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Select Accommodation
                    </label>
                    <select
                      value={form.accommodation}
                      onChange={(e) => setForm({ ...form, accommodation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm bg-white"
                    >
                      {[
                        'Tents',
                        'Swiss Tents',
                        'Home Space',
                        'Villa',
                        '3 Star Hotel',
                        '5 Star Hotel',
                      ].map((acc) => (
                        <option key={acc} value={acc}>
                          {acc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 8. Choose Transportation & 9. Select Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Choose Transportation
                    </label>
                    <select
                      value={form.transportation}
                      onChange={(e) => setForm({ ...form, transportation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm bg-white"
                    >
                      {['By Road', 'By Railway', 'By Air'].map((tr) => (
                        <option key={tr} value={tr}>
                          {tr}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Select Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                </div>

                {/* 10. Expected budget if any */}
                <div>
                  <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                    Expected budget if any.
                  </label>
                  <input
                    type="text"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="Enter Budget (e.g. ₹25,000 per person)"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700] transition-colors"
                >
                  Send Custom Trip Requirements
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#161C20] text-white space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#F5B700]">
                CORPORATE, COLLEGE & PRIVATE BATCHES
              </h2>
              <p className="text-sm text-[#C7D0D7] leading-relaxed">
                Over 30+ corporate and educational hubs trust Thrill Blazers for end-to-end
                expedition design, certified mountaineering leaders, medical backup, and transparent
                billing.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-2 text-xs text-[#DCE2E7]">
                <p>Direct Desk: {BRAND_CONTACT.phone}</p>
                <p>Email: {BRAND_CONTACT.email}</p>
              </div>
            </div>
            <VadodaraMapEmbed />
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- CONTACT (/contact) ---------------- */
export const ContactPage: React.FC = () => {
  const { showToast } = useApp();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Message received! Our support desk will respond shortly.');
  };

  return (
    <div className="pt-[72px]">
      <section className="relative h-60 sm:h-68 bg-[#161C20] flex items-end overflow-hidden">
        <img
          src={ASSETS.heroHimalaya}
          alt="Contact Thrill Blazers"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12171A]/90 via-[#12171A]/55 to-[#12171A]/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">Contact</h1>
          <p className="text-base text-[#F5B700] font-semibold mt-1">We&apos;d love to hear from you</p>
          <p className="text-sm text-[#DCE2E7] mt-1">
            Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3DC] p-6 sm:p-8 shadow-sm">
            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                <p className="text-base font-bold text-emerald-900">Message Sent Successfully</p>
                <p className="text-sm text-emerald-800">
                  Thank you, {form.name}. Our Vadodara team will reply to {form.email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', mobile: '', email: '', subject: '', message: '' });
                  }}
                  className="px-4 py-2 rounded-lg bg-[#1A2126] text-white text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Mobile No *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Subject *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5A656E] mb-1">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E6E3DC] space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1A2126]">REGISTERED OFFICE</h2>
              <div className="space-y-3 text-sm text-[#4A555E]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D99E00] shrink-0 mt-1" />
                  <span>{BRAND_CONTACT.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D99E00] shrink-0" />
                  <span className="font-mono tabular-nums">{BRAND_CONTACT.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D99E00] shrink-0" />
                  <span>{BRAND_CONTACT.email}</span>
                </p>
                <p className="pt-2 border-t border-[#E6E3DC] text-xs text-[#5A656E]">
                  Booking & Cancellation Desk: <strong>{BRAND_CONTACT.cancellationPhone}</strong> (
                  {BRAND_CONTACT.workingHours}) · {BRAND_CONTACT.bookingsEmail}
                </p>
              </div>
            </div>
            <VadodaraMapEmbed />
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- CONTEST GALLERY (/contest-gallery) ---------------- */
export const ContestGalleryPage: React.FC = () => {
  const { contestEntries, votedIds, voteContestEntry, navigate } = useApp();
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');

  const items = contestEntries.filter((e) => filter === 'all' || e.type === filter);

  return (
    <div className="pt-[72px]">
      <section className="relative h-60 sm:h-68 bg-[#161C20] flex items-end overflow-hidden">
        <img
          src={ASSETS.heroHimalaya}
          alt="Contest Gallery"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12171A]/90 via-[#12171A]/55 to-[#12171A]/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
              Contest Gallery
            </h1>
            <p className="text-sm text-[#DCE2E7] mt-1">
              Community photography and expedition reels captured by Thrill Blazers travelers.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/photo-contest-form')}
              className="px-4 py-2.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-xs font-bold hover:bg-[#E0A700]"
            >
              Enter Photo Contest
            </button>
            <button
              type="button"
              onClick={() => navigate('/video-contest-form')}
              className="px-4 py-2.5 rounded-lg bg-white/15 text-white border border-white/25 text-xs font-bold hover:bg-white/25"
            >
              Enter Video Contest
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="inline-flex items-center p-1 bg-white border border-[#E6E3DC] rounded-lg">
          {[
            { id: 'all', label: 'All Entries' },
            { id: 'photo', label: 'Photography' },
            { id: 'video', label: 'Video Reels' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                filter === tab.id ? 'bg-[#1A2126] text-white' : 'text-[#5A656E] hover:text-[#1A2126]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const voted = votedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-[#E6E3DC] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#161C20] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 text-white text-[11px] font-semibold flex items-center gap-1">
                      {item.type === 'photo' ? (
                        <Camera className="w-3 h-3 text-[#F5B700]" />
                      ) : (
                        <Film className="w-3 h-3 text-[#F5B700]" />
                      )}
                      {item.type === 'photo' ? 'Photo' : 'Video'}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#5A656E]">
                      {item.location} · {item.date}
                    </p>
                    <h3 className="text-base font-bold text-[#1A2126]">{item.title}</h3>
                    <p className="text-xs text-[#5A656E]">
                      By <span className="font-semibold text-[#1A2126]">{item.author}</span> ·{' '}
                      {item.tripName}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-[#E6E3DC] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#5A656E] tabular-nums">
                    {item.votes} votes
                  </span>
                  <button
                    type="button"
                    onClick={() => voteContestEntry(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      voted
                        ? 'bg-[#1A2126] text-[#F5B700]'
                        : 'border border-[#E6E3DC] text-[#1A2126] hover:border-[#1A2126]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${voted ? 'fill-[#F5B700]' : ''}`} />
                    {voted ? 'Voted' : 'Vote'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* ---------------- PHOTO / VIDEO CONTEST FORM ---------------- */
export const ContestFormPage: React.FC<{ mode: 'photo' | 'video' }> = ({ mode }) => {
  const { addContestEntry, navigate } = useApp();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [tripName, setTripName] = useState(TRIPS[0].title);
  const [previewUrl, setPreviewUrl] = useState<string>(
    mode === 'photo' ? ASSETS.kashmirLake : ASSETS.ladakhBiking
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addContestEntry({
      type: mode,
      title,
      author,
      location,
      tripName,
      image: previewUrl,
    });
    navigate('/contest-gallery');
  };

  return (
    <div className="pt-[72px]">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B88600]">
            Thrill Blazers Community Awards
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1A2126] mt-1">
            {mode === 'photo' ? 'PARTICIPATE IN PHOTO CONTEST' : 'PARTICIPATE IN VIDEO CONTEST'}
          </h1>
          <p className="text-sm text-[#5A656E] mt-2">
            Share your finest frame or expedition reel from a Thrill Blazers trip. Winning entries
            receive Thrill Wallet vouchers and featured placement in our gallery.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#E6E3DC] p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                Entry Title *
              </label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={mode === 'photo' ? 'e.g. Sunrise at Chandrashila' : 'e.g. Riding Umling La Reel'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                Participant Name *
              </label>
              <input
                required
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                Captured Location *
              </label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Spiti Valley, Himachal"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                Thrill Blazers Trip
              </label>
              <select
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm bg-white"
              >
                {TRIPS.map((t) => (
                  <option key={t.slug} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5A656E] mb-1.5">
              {mode === 'photo' ? 'Upload Photograph (JPG/PNG)' : 'Upload Video Thumbnail / Clip'}
            </label>
            <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-[#D4CFC5] hover:border-[#1A2126] cursor-pointer bg-[#FAF9F6] transition-colors">
              <Upload className="w-6 h-6 text-[#5A656E] mb-2" />
              <span className="text-xs font-semibold text-[#1A2126]">
                Click to select a file (or submit with default expedition preview)
              </span>
              <input
                type="file"
                accept={mode === 'photo' ? 'image/*' : 'video/*,image/*'}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700]"
          >
            Publish Entry to Contest Gallery
          </button>
        </form>
      </section>
    </div>
  );
};
