import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldCheck,
  Target,
  Users,
  X,
} from 'lucide-react';
import {
  BRAND_STATS,
  TBH_HIGHLIGHTS,
  TBH_PERKS,
  TBH_TRAVELLING_REASONS,
  TEAM_MEMBERS,
  TRAVEL_AGENT_BENEFITS,
  TRAVEL_AGENT_TERMS,
  WHY_THRILLBLAZERS_POINTS,
} from '../data/brandData';
import { ASSETS, MEDIA_COVERAGE_ITEMS, THRILL_DIARIES } from '../data/trips';
import { useApp } from '../context/AppContext';

const PageBanner: React.FC<{ title: string; subtitle?: string; image: string }> = ({
  title,
  subtitle,
  image,
}) => {
  const { navigate } = useApp();
  return (
    <section className="relative h-60 sm:h-72 bg-[#161C20] flex items-end overflow-hidden">
      <img
        src={image}
        alt={title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#12171A]/90 via-[#12171A]/55 to-[#12171A]/25" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
        <div className="flex items-center gap-2 text-xs text-white/75 mb-2">
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#F5B700]">
            Home
          </button>
          <span>/</span>
          <span className="text-[#F5B700] font-medium">{title}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="text-sm sm:text-base text-[#DCE2E7] mt-1.5 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
};

/* ---------------- ABOUT US (/about-us) ---------------- */
export const AboutUsPage: React.FC = () => {
  return (
    <div className="pt-[72px]">
      <PageBanner
        title="About Us"
        subtitle="Better to see something once than hear about it a thousand times."
        image={ASSETS.heroHimalaya}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Founder Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#E6E3DC] bg-[#161C20]">
              <img
                src={ASSETS.heroHimalaya}
                alt="Thrill Blazers Founder & Expedition Heritage"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs uppercase tracking-wider text-[#F5B700] font-semibold">
                  Founded in 2015 · Vadodara
                </p>
                <p className="font-display text-2xl font-bold mt-0.5">Mr. Dhaivat Pandya</p>
                <p className="text-xs text-white/80">Founder & Managing Director</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A2126]">
              BETTER TO SEE SOMETHING ONCE THAN HEAR ABOUT IT A THOUSAND TIMES
            </h2>
            <p className="text-sm sm:text-base text-[#4A555E] leading-relaxed">
              THRILL BLAZERS was founded by Mr. Dhaivat Pandya in 2015, a dynamic personality
              infused with entrepreneurial spirit. His far-sighted vision and keen business acumen
              provide the necessary leadership and impetus for THRILLER ACTIVITIES.
            </p>
            <p className="text-sm sm:text-base text-[#4A555E] leading-relaxed">
              He wanted to travel the world and explore the unknown, but due to his family&apos;s
              financial crises, it couldn&apos;t be afforded. This challenge led to the creation of
              THRILL BLAZERS. After finishing high school, he started a job as an instructor while
              studying for his B.Tech. He resolved many ups and downs in the company&apos;s profile.
            </p>
            <p className="text-sm sm:text-base text-[#1A2126] font-medium leading-relaxed bg-white border border-[#E6E3DC] p-4 rounded-xl">
              He has a policy he calls &ldquo;FIRST I, AND THEN OTHERS,&rdquo; which means he first
              experiences the trek himself before arranging it for someone else. He thinks like a
              customer and serves as an organizer.
            </p>
          </div>
        </div>

        {/* Mission, Vision & Goal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white border border-[#E6E3DC] space-y-3">
            <Compass className="w-7 h-7 text-[#D99E00]" />
            <h3 className="font-display text-2xl font-bold text-[#1A2126]">
              OUR MISSION, VISION & VALUES
            </h3>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              We at THRILL BLAZERS believe in building strong relationships with our clients by
              maintaining transparency regarding the quality of service and the safety measures
              associated with it. THRILL BLAZERS strives to ensure that travellers can experience
              the true essence of the natural beauty of Mother Nature.
            </p>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              As an adventurous tour operator, we aim to provide excellent, high-standard quality
              service in terms of shelter, food, and entertainment.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#E6E3DC] space-y-3">
            <Target className="w-7 h-7 text-[#D99E00]" />
            <h3 className="font-display text-2xl font-bold text-[#1A2126]">OUR GOAL</h3>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              Adventurous trekking in unexplored natural places, combined with high-quality service
              and comprehensive safety measures, provides a thrilling, exciting, and delightful tour
              experience for trekkers and travellers.
            </p>
          </div>
        </div>

        {/* Stats Band */}
        <div className="rounded-2xl bg-[#161C20] text-white p-8 sm:p-10 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
            DOING THE RIGHT THING, AT THE RIGHT TIME.
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_STATS.map((s) => (
              <div key={s.label} className="space-y-1">
                <p className="font-display text-4xl font-extrabold text-[#F5B700] tabular-nums">
                  {s.value}
                </p>
                <p className="text-xs sm:text-sm text-[#C7D0D7]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Destinations Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
            <img
              src={ASSETS.heroHimalaya}
              alt="Adventure Trips"
              referrerPolicy="no-referrer"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="font-display text-2xl font-bold text-[#1A2126]">ADVENTURE TRIPS</h3>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              Leh - Ladakh, Himachal Pradesh - Manali, Kullu, Kasol, Tirthan Valley, Jibhi, Jispa,
              Bhrigu Lake Trek, Uttarakhand - Kedarnath, Kedarkantha, Chopta, Tungnath,
              Chandrashila, Devprayag, Sonprayag, Rishikesh, Mussoorie, Haridwar.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
            <img
              src={ASSETS.ladakhBiking}
              alt="Adventure Activities"
              referrerPolicy="no-referrer"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="font-display text-2xl font-bold text-[#1A2126]">ADVENTURE ACTIVITIES</h3>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              River Rafting, Paragliding, Mountain Biking, Trekking, Hiking, Rope Activities.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
            <img
              src={ASSETS.thailandCoast}
              alt="Leisure Trips"
              referrerPolicy="no-referrer"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="font-display text-2xl font-bold text-[#1A2126]">LEISURE TRIPS</h3>
            <p className="text-sm text-[#4A555E] leading-relaxed">
              Kashmir, Goa, Tirthan Valley, Jispa, Jibhi, Jaisalmer, Udaipur, Thailand, Maldives.
            </p>
          </div>
        </div>

        {/* All 18 Verified Team Members */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B88600]">
              People Behind Every Batch
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#1A2126] mt-1">OUR TEAM</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="p-5 rounded-xl bg-white border border-[#E6E3DC] flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#1A2126] text-[#F5B700] font-display font-bold text-lg flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1A2126] truncate">{member.name}</p>
                  <p className="text-xs text-[#5A656E] truncate">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- WHY THRILLBLAZERS (/why-thrillblazers) ---------------- */
const WHY_SLIDES = [
  { image: ASSETS.heroHimalaya, caption: 'Certified Mountaineering Leaders on Every Himalayan Ridge' },
  { image: ASSETS.ladakhBiking, caption: 'Full Backup Sweep Vehicle, Mechanic & Oxygen on Bike Circuits' },
  { image: ASSETS.kashmirLake, caption: 'Quality High-Altitude Camps & Hygienic Trail Meals' },
  { image: ASSETS.kedarnathValley, caption: 'ISO 9001:2015 Certified & ATOAI Registered Operations' },
  { image: ASSETS.jaisalmerDesert, caption: 'Gujarat Tourism 2019 Best Adventure Tour Operator Awardee' },
];

export const WhyThrillblazersPage: React.FC = () => {
  const { navigate } = useApp();
  const [slide, setSlide] = useState(0);

  return (
    <div className="pt-[72px]">
      <PageBanner
        title="Why Thrillblazers ?"
        subtitle="Why you should choose us for your next Himalayan trek, bike circuit, or leisure escape."
        image={ASSETS.heroHimalaya}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        {/* 5-Slide Interactive Showcase Carousel ('Item X of 5') */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#161C20] border border-[#E6E3DC]">
              <img
                src={WHY_SLIDES[slide].image}
                alt={WHY_SLIDES[slide].caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <p className="text-sm sm:text-base font-semibold leading-snug">
                  {WHY_SLIDES[slide].caption}
                </p>
                <span className="font-mono text-xs text-[#F5B700] whitespace-nowrap shrink-0 tabular-nums">
                  Item {slide + 1} of {WHY_SLIDES.length}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {WHY_SLIDES.map((s, idx) => (
                  <button
                    key={s.caption}
                    type="button"
                    onClick={() => setSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === slide ? 'w-8 bg-[#1A2126]' : 'w-2 bg-[#D4CFC5]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlide((s) => (s - 1 + WHY_SLIDES.length) % WHY_SLIDES.length)}
                  className="w-10 h-10 rounded-lg border border-[#E6E3DC] bg-white flex items-center justify-center hover:border-[#1A2126]"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((s) => (s + 1) % WHY_SLIDES.length)}
                  className="w-10 h-10 rounded-lg border border-[#E6E3DC] bg-white flex items-center justify-center hover:border-[#1A2126]"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A2126]">
              WHY YOU SHOULD CHOOSE US?
            </h2>
            <ul className="space-y-3">
              {WHY_THRILLBLAZERS_POINTS.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#E6E3DC]"
                >
                  <span className="font-mono text-xs font-bold text-[#B88600] mt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-[#1A2126]">{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/treks-tours')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700]"
              >
                Explore Certified Trips <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- TBH CLUB (/tbh-club) ---------------- */
export const TbhClubPage: React.FC = () => {
  const { user, joinTbhClub, navigate } = useApp();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const tbhFaqs = [
    {
      q: 'What exactly is TBH?',
      a: 'TBH stands for THRILL BLAZERS BIKING & HIKING CLUB, an exclusive adventure club formed by Thrill Blazers with the sole objective of providing lifelong experiences, memories, and a growth network for wanderers and business owners.',
    },
    {
      q: 'What are the exciting perks from TBH?',
      a: 'Members receive Rs. 300 in Thrill Wallet on joining, Rs. 250 after every trip, 2 trip vouchers worth Rs. 1,000 each, 10% off on selected trips after 5 trips, discounted hotel rates across India, 10–15% off at partner restaurants, TBH membership certificate, and Rubaru business consultation sessions.',
    },
    {
      q: 'Why choose TBH from a travelling point of view?',
      a: 'Enjoy 1 monthly Biking & Hiking trip, an annual mountain cleaning trip, 1 beach cleaning trip, 1 tree plantation camp, safety assurance by Thrill Blazers, a whole-year travel calendar, festival celebrations, and a tight-knit biking community.',
    },
    {
      q: 'How does TBH support business networking?',
      a: 'Through RUBARU SESSIONS and regular one-on-one meetups with fellow business owners and consultants, members grow word-of-mouth referrals, learn from peers, and expand their audience in a welcoming, non-judgmental community.',
    },
  ];

  return (
    <div className="pt-[72px]">
      <PageBanner
        title="TBH Club"
        subtitle="Welcome to Thrill Blazers Biking & Hiking Club — monthly trails, community impact, and Rubaru business networking."
        image={ASSETS.ladakhBiking}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Intro + Membership CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B88600]">
              Welcome To Thrill Blazers · Biking & Hiking Club
            </p>
            <h2 className="font-display text-4xl font-extrabold text-[#1A2126]">
              DON&apos;T WAIT FOR THE PERFECT WEEKEND TO EXPLORE NATURE
            </h2>
            <p className="text-sm sm:text-base text-[#4A555E] leading-relaxed">
              Just imagine having a biking trip to an unknown place with a whole biker&apos;s gang —
              fun camping days, finding routes through the mountains, hiking through dense forests,
              and late nights with bonfire games. True adventure lovers want to explore nature at
              every chance they get, without getting stuck waiting for friends or planning logistics.
            </p>
            <p className="text-sm sm:text-base text-[#4A555E] leading-relaxed">
              In TBH we also provide a platform where business persons can present an overview of
              their business, learn from peers, develop contacts, and grow through dedicated{' '}
              <strong>RUBARU SESSIONS</strong> and one-on-one regular meetups at no extra cost.
            </p>

            <div className="pt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TBH_HIGHLIGHTS.map((h) => (
                <div
                  key={h}
                  className="p-3.5 rounded-lg bg-white border border-[#E6E3DC] text-xs font-bold text-[#1A2126]"
                >
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#161C20] text-white rounded-2xl p-8 space-y-5">
            <div className="flex items-center gap-2 text-[#F5B700] text-xs font-semibold uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>TBH Membership</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold">JOIN THRILL BLAZERS FAMILY</h3>
            <p className="text-sm text-[#C7D0D7] leading-relaxed">
              Activate your TBH Club membership today to instantly receive{' '}
              <strong className="text-[#F5B700]">₹300 in your Thrill Wallet</strong>, 2 trip
              vouchers worth ₹1,000 each, and access to monthly biking & hiking departures.
            </p>
            {user?.isTbhMember ? (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/30 space-y-2">
                <p className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <Check className="w-4 h-4" /> Active TBH Club Member
                </p>
                <p className="text-xs text-[#C7D0D7]">
                  Your ₹300 joining bonus is active in your Thrill Wallet.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/account')}
                  className="mt-2 px-4 py-2 rounded-lg bg-white text-[#1A2126] text-xs font-bold"
                >
                  Open Thrill Wallet
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={joinTbhClub}
                className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700] transition-colors"
              >
                Join TBH Club & Claim ₹300 Wallet Bonus
              </button>
            )}
          </div>
        </div>

        {/* Exciting Perks & Travelling Point of View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-white border border-[#E6E3DC] space-y-5">
            <h3 className="font-display text-3xl font-bold text-[#1A2126]">EXCITING PERKS FROM TBH</h3>
            <ul className="space-y-3">
              {TBH_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm text-[#3F4A52]">
                  <Check className="w-4 h-4 text-[#D99E00] shrink-0 mt-0.5" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#E6E3DC] space-y-5">
            <h3 className="font-display text-3xl font-bold text-[#1A2126]">
              WHY CHOOSE TBH? — TRAVELLING POINT OF VIEW
            </h3>
            <ul className="space-y-3">
              {TBH_TRAVELLING_REASONS.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-[#3F4A52]">
                  <Check className="w-4 h-4 text-[#D99E00] shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick FAQs Accordion */}
        <div className="max-w-3xl space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A2126]">
            QUICK FAQS
          </h2>
          <div className="divide-y divide-[#E6E3DC] rounded-xl border border-[#E6E3DC] bg-white overflow-hidden">
            {tbhFaqs.map((item, idx) => (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6]"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#1A2126]">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5A656E] shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-[#4A555E] leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- TRAVEL AGENT B2B (/travel-agent) ---------------- */
export const TravelAgentPage: React.FC = () => {
  const { showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    agencyName: '',
    contactName: '',
    phone: '',
    email: '',
    gstNo: '',
    aadhaarNo: '',
    officeAddress: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Travel Agent KYC application submitted for verification!');
  };

  return (
    <div className="pt-[72px]">
      <PageBanner
        title="ARE YOU A TRAVEL AGENT?"
        subtitle="Partner with Thrill Blazers — India's fast-growing adventure operator — and showcase your trips online."
        image={ASSETS.kedarnathValley}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* How Does It Work */}
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1A2126]">
            HOW DOES IT WORK?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Sign Up & KYC Verification',
                desc: 'Get your travel business onboard by submitting your personal & business KYC documents (GST, Aadhaar, State Office Address) and get verified by Thrill Blazers.',
              },
              {
                step: '02',
                title: 'Add Your Services',
                desc: 'After verification, onboard to thrillblazers.in and start uploading your Tours, Treks, and Activities itineraries to showcase to our visitors.',
              },
              {
                step: '03',
                title: 'Get Online Bookings',
                desc: 'Sit back and grow! Receive standardized online bookings backed by our dedicated partner support desk and assured profit margins.',
              },
            ].map((s) => (
              <div key={s.step} className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
                <span className="font-mono text-xs font-bold text-[#B88600]">{s.step}</span>
                <h3 className="text-lg font-bold text-[#1A2126]">{s.title}</h3>
                <p className="text-sm text-[#4A555E] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Register + Working Registration Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-extrabold text-[#1A2126]">
                WHY REGISTER YOUR BUSINESS AT THRILL BLAZERS?
              </h2>
              {[
                {
                  title: 'Boost Your Revenue',
                  desc: 'Get 10x more business by using Thrill Blazers online booking platform.',
                },
                {
                  title: 'Long-Lasting Partnership',
                  desc: 'We always think about how we can grow together with our partners and build long-term business relations.',
                },
                {
                  title: 'Remarkable Support',
                  desc: 'Our dedicated team appointed for partners is always ready to help and solve any operational questions.',
                },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl bg-white border border-[#E6E3DC]">
                  <h3 className="text-base font-bold text-[#1A2126]">{item.title}</h3>
                  <p className="text-sm text-[#5A656E] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
              <h3 className="font-display text-2xl font-bold text-[#1A2126]">
                BENEFITS FROM COLLABORATION
              </h3>
              <ul className="space-y-2 text-sm text-[#3F4A52]">
                {TRAVEL_AGENT_BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D99E00] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#E6E3DC] space-y-3">
              <h3 className="font-display text-2xl font-bold text-[#1A2126]">
                PARTNER TERMS & CONDITIONS
              </h3>
              <ul className="space-y-2 text-sm text-[#3F4A52] list-disc pl-5">
                {TRAVEL_AGENT_TERMS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Working KYC Form (Fixes broken href='#' Register link from Blueprint) */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E6E3DC] p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B88600] mb-2">
              <Briefcase className="w-4 h-4" />
              <span>B2B Partner Onboarding</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold text-[#1A2126]">
              TRAVEL AGENT REGISTRATION
            </h3>
            <p className="text-sm text-[#5A656E] mt-1 mb-6">
              Mandatory documents required: 1. Travel Agent GST No. · 2. Travel Agent Aadhaar Card ·
              3. State Office Address.
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                <p className="text-base font-bold text-emerald-900">
                  Partner KYC Submitted Successfully
                </p>
                <p className="text-sm text-emerald-800">
                  Thank you, <strong>{form.agencyName}</strong>. Our Business Development team in
                  Vadodara will verify your GST ({form.gstNo}) and contact you within 2 working
                  days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-[#1A2126] text-white text-xs font-semibold"
                >
                  Submit Another Agency
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Travel Agency / Business Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.agencyName}
                      onChange={(e) => setForm({ ...form, agencyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                      placeholder="e.g. Peak Horizons Travels"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Authorized Person Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.contactName}
                      onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                      placeholder="Full name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                      placeholder="+91 98XXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Business Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                      placeholder="partner@agency.in"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Travel Agent GST No. (Mandatory) *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.gstNo}
                      onChange={(e) => setForm({ ...form, gstNo: e.target.value.toUpperCase() })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm font-mono uppercase"
                      placeholder="24XXXXX1234X1Z5"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                      Travel Agent Aadhaar Card No. *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.aadhaarNo}
                      onChange={(e) => setForm({ ...form, aadhaarNo: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm font-mono"
                      placeholder="XXXX XXXX XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5A656E] mb-1">
                    State Office Address *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.officeAddress}
                    onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E3DC] text-sm"
                    placeholder="Complete registered office address with PIN code and state"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#F5B700] text-[#1A2126] text-sm font-bold hover:bg-[#E0A700] transition-colors"
                >
                  Register as Travel Agent
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- MEDIA COVERAGE (/media-coverage) ---------------- */
export const MediaCoveragePage: React.FC = () => {
  const [selected, setSelected] = useState<(typeof MEDIA_COVERAGE_ITEMS)[number] | null>(null);

  return (
    <div className="pt-[72px]">
      <PageBanner
        title="Media Coverage"
        subtitle="Awards, press features, and regional recognition for Thrill Blazers adventure expeditions."
        image={ASSETS.jaisalmerDesert}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MEDIA_COVERAGE_ITEMS.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="group bg-white rounded-xl border border-[#E6E3DC] overflow-hidden cursor-pointer hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#161C20]">
                <img
                  src={item.image}
                  alt={item.headline}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-xs font-semibold text-[#B88600] uppercase tracking-wider">
                  {item.outlet} · {item.date}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A2126] group-hover:text-[#B88600] transition-colors">
                  {item.headline}
                </h2>
                <p className="text-sm text-[#5A656E] leading-relaxed">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#161C20]">
              <img src={selected.image} alt={selected.headline} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-[#1A2126] flex items-center justify-center"
                aria-label="Close press highlight"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B88600]">
                <Award className="w-4 h-4" />
                <span>
                  {selected.outlet} · {selected.date}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold text-[#1A2126]">{selected.headline}</h3>
              <p className="text-sm text-[#4A555E] leading-relaxed">{selected.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- THRILL DIARIES (/thrill-diaries) ---------------- */
export const ThrillDiariesPage: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const article = THRILL_DIARIES.find((d) => d.id === activeId);

  return (
    <div className="pt-[72px]">
      <PageBanner
        title="Thrill Diaries"
        subtitle="Field notes, packing checklists, and route journals directly from Thrill Blazers instructors."
        image={ASSETS.kashmirLake}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {article ? (
          <article className="max-w-3xl mx-auto space-y-6">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5A656E] hover:text-[#1A2126]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Thrill Diaries
            </button>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#B88600] uppercase tracking-wider">
                {article.category} · {article.date} · {article.readTime}
              </p>
              <h2 className="font-display text-4xl font-extrabold text-[#1A2126] leading-tight">
                {article.title}
              </h2>
              <p className="text-sm text-[#5A656E]">By {article.author}</p>
            </div>
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover rounded-2xl"
            />
            <div className="space-y-4 text-base text-[#364048] leading-relaxed">
              {article.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THRILL_DIARIES.map((d) => (
              <article
                key={d.id}
                onClick={() => setActiveId(d.id)}
                className="group bg-white rounded-xl border border-[#E6E3DC] overflow-hidden cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#161C20]">
                    <img
                      src={d.image}
                      alt={d.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs text-[#5A656E]">
                      {d.category} · {d.date} · {d.readTime}
                    </p>
                    <h3 className="text-lg font-bold text-[#1A2126] group-hover:text-[#B88600] transition-colors leading-snug">
                      {d.title}
                    </h3>
                    <p className="text-sm text-[#5A656E] leading-relaxed">{d.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 flex items-center justify-between text-xs font-semibold text-[#1A2126]">
                  <span>{d.author.split(' · ')[0]}</span>
                  <span className="text-[#B88600]">Read Story →</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
