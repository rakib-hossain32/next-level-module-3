
//type guard

// in typeof

type Alphanuemaric = number | string

const add = (num1:Alphanuemaric, num2:Alphanuemaric) => {
    if (typeof num1 ==="number" && typeof num2 === 'number') {
        return num1 + num2
    } else {
         return num1.toString() + num2.toString()
    }
}



// console.log(add(22,3))
// console.log(add(22,"3"))
// console.log(add("3", "4")) 


type NormalUser = {
    name: string
}

type AdminUser = {
    name: string;
    role: "Admin"
}

const getUserInfo = (user: NormalUser | AdminUser) => { 

if ('role' in user) {
    console.log(`${user.name} this is ${user.role}`)
} else {
    console.log(`${user.name}`)
}

 }

 getUserInfo({name: "Akib", role: "Admin"})



//  'use client';

// import React from 'react';
// import Link from 'next/link';
// import {
//   ArrowRight, Sparkles, GraduationCap, Star, BookOpen,
//   Users, Award, CheckCircle, BarChart3, Bell, Shield
// } from 'lucide-react';

// // ============================================================
// // ✅ ADMIN PANEL CONTROLLABLE DATA
// // ভবিষ্যতে এই পুরো অবজেক্টটা GET /api/hero থেকে আসবে
// // Admin Panel → Settings → Hero Section
// // ============================================================
// const heroData = {
//   // Badge (ট্যাগলাইন)
//   badge: 'সুন্নাহ ভিত্তিক আধুনিক ইসলামি শিক্ষা',

//   // Main Heading
//   headline: {
//     line1: 'আলোর পথে গড়ি',
//     highlight: 'ডিজিটাল মাদরাসা',
//     line2: 'ব্যবস্থাপনা',
//   },

//   // Subtitle
//   subtitle: 'দারুল হুদা মাদরাসা — কুরআন-সুন্নাহর শিক্ষার সাথে আধুনিক ডিজিটাল ব্যবস্থাপনার পূর্ণাঙ্গ সমন্বয়। অনলাইন ভর্তি, ডিজিটাল রেজাল্ট এবং অভিভাবক পোর্টাল।',

//   // CTA Buttons
//   cta: {
//     primary: { label: 'ভর্তির আবেদন করুন', href: '/admission' },
//     secondary: { label: 'আমাদের সম্পর্কে', href: '/about' },
//   },

//   // Quick Stats
//   stats: [
//     { value: '৫০০+', label: 'ছাত্র' },
//     { value: '৩০+', label: 'শিক্ষক' },
//     { value: '১৫+', label: 'বছর' },
//     { value: '৪টি', label: 'বিভাগ' },
//   ],

//   // System Feature Cards (Visual Panel)
//   systemFeatures: [
//     { icon: GraduationCap, label: 'অনলাইন ভর্তি', sub: 'ঘরে বসেই আবেদন', color: 'from-primary to-[#0d5c38]', active: true },
//     { icon: BarChart3, label: 'ডিজিটাল রেজাল্ট', sub: 'তাৎক্ষণিক ফলাফল', color: 'from-blue-600 to-blue-800', active: false },
//     { icon: BookOpen, label: 'হিফজ ট্র্যাকার', sub: 'পারা অগ্রগতি', color: 'from-amber-500 to-amber-700', active: false },
//     { icon: Bell, label: 'নোটিশ & এসএমএস', sub: 'রিয়েল-টাইম আপডেট', color: 'from-purple-600 to-purple-800', active: false },
//   ],

//   // Trust Badges
//   trustBadges: [
//     { icon: Shield, text: 'নিরাপদ পরিবেশ' },
//     { icon: Award, text: 'সেরা ফলাফল ২০২৪' },
//     { icon: Users, text: 'অভিজ্ঞ শিক্ষক মন্ডলী' },
//   ],

//   // Admission Status (admin toggle করতে পারবে)
//   admissionOpen: true,
//   admissionNote: 'নতুন শিক্ষাবর্ষে আসন সীমিত',
// };

// export default function Hero() {
//   return (
//     <section className="relative min-h-[88vh] flex items-center bg-[#0b3320] text-white overflow-hidden">
//       {/* ─── Background Layers ─── */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#0b3320] via-[#0f4a2c] to-[#081f15]" />
//       <div className="absolute inset-0 opacity-[0.05]"
//         style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
//       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
//       <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-400/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
//         <div className="grid lg:grid-cols-2 gap-14 items-center">

//           {/* ── LEFT: Text Content ── */}
//           <div className="space-y-7 text-center lg:text-left">

//             {/* Badge */}
//             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 text-sm font-bold border border-white/15 shadow-inner">
//               <Sparkles size={14} className="text-yellow-400" />
//               <span>{heroData.badge}</span>
//             </div>

//             {/* Headline */}
//             <h1 className="text-4xl sm:text-5xl md:text-[52px] font-900 leading-[1.1] tracking-tight">
//               {heroData.headline.line1} <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400">
//                 {heroData.headline.highlight}
//               </span>
//               <br />
//               {heroData.headline.line2}
//             </h1>

//             {/* Subtitle */}
//             <p className="text-white/65 text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
//               {heroData.subtitle}
//             </p>



//             {/* CTAs */}
//             <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
//               <Link href={heroData.cta.primary.href}
//                 className="group inline-flex items-center gap-2 bg-white text-primary px-7 py-3.5 rounded-2xl font-bold text-base shadow-xl shadow-black/20 hover:bg-yellow-300 hover:text-primary transition-all hover:-translate-y-1 duration-200"
//               >
//                 {heroData.cta.primary.label}
//                 <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <Link href={heroData.cta.secondary.href}
//                 className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-7 py-3.5 rounded-2xl font-bold text-base hover:bg-white/20 transition-all duration-200"
//               >
//                 {heroData.cta.secondary.label}
//               </Link>
//             </div>

//             {/* Trust badges */}
//             <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
//               {heroData.trustBadges.map((b) => {
//                 const Icon = b.icon;
//                 return (
//                   <div key={b.text} className="flex items-center gap-1.5 text-xs text-white/50 font-medium">
//                     <Icon size={13} className="text-white/40" />
//                     {b.text}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* ── RIGHT: System Dashboard Preview ── */}
//           <div className="hidden lg:block">
//             <div className="relative">
//               {/* Admission open badge */}
//               {heroData.admissionOpen && (
//                 <div className="absolute -top-5 right-6 z-20 bg-yellow-400 text-[#0d3d26] rounded-2xl px-4 py-2 text-xs font-black shadow-lg flex items-center gap-2 rotate-2 hover:rotate-0 transition-transform">
//                   <span className="w-2 h-2 rounded-full bg-[#0d3d26] animate-pulse" />
//                   ভর্তি চলছে — {heroData.admissionNote}
//                 </div>
//               )}

//               {/* Main Panel */}
//               <div className="bg-white/6 backdrop-blur-2xl rounded-[36px] border border-white/12 p-6 shadow-2xl">

//                 {/* Panel Header */}
//                 <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
//                   <div className="flex items-center gap-3">
//                     <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[#0d5c38] flex items-center justify-center shadow-lg shadow-primary/30">
//                       <GraduationCap size={18} className="text-white" />
//                     </div>
//                     <div>
//                       <p className="text-sm font-bold text-white leading-none">দারুল হুদা</p>
//                       <p className="text-[10px] text-white/40 mt-0.5">ম্যানেজমেন্ট সিস্টেম</p>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-1.5">
//                     <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
//                     <span className="text-[10px] text-white/50 font-medium">Live</span>
//                   </div>
//                 </div>

//                 {/* Feature Grid */}
//                 <div className="grid grid-cols-2 gap-3 mb-4">
//                   {heroData.systemFeatures.map((feat, i) => {
//                     const Icon = feat.icon;
//                     return (
//                       <div key={i} className={`rounded-2xl p-4 bg-gradient-to-br ${feat.color} relative overflow-hidden group hover:-translate-y-0.5 transition-transform duration-200 cursor-default`}>
//                         <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2" />
//                         <div className="relative z-10">
//                           <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center mb-3">
//                             <Icon size={17} className="text-white" />
//                           </div>
//                           <p className="text-sm font-bold text-white leading-snug">{feat.label}</p>
//                           <p className="text-[10px] text-white/60 mt-0.5">{feat.sub}</p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>

//                 {/* Bottom status strip */}
//                 <div className="bg-white/8 rounded-2xl px-4 py-3 flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <Award size={15} className="text-yellow-400" />
//                     <span className="text-xs font-bold text-white">সেরা ফলাফল ২০২৪</span>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     {[...Array(5)].map((_, si) => (
//                       <Star key={si} size={11} className="text-yellow-400 fill-yellow-400" />
//                     ))}
//                   </div>
//                 </div>

//                 {/* Student count bar */}
//                 <div className="mt-3 bg-white/8 rounded-2xl px-4 py-3">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-xs text-white/50 font-medium">বার্ষিক ভর্তির লক্ষ্যমাত্রা</span>
//                     <span className="text-xs font-bold text-white">৮৫%</span>
//                   </div>
//                   <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
//                     <div className="h-full w-[85%] bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full" />
//                   </div>
//                   <div className="flex items-center gap-1.5 mt-2">
//                     <CheckCircle size={11} className="text-green-400" />
//                     <span className="text-[10px] text-white/40">৪২৫ জন ভর্তি সম্পন্ন / মোট ৫০০ আসন</span>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }
