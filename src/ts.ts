// "use client";



// import React, { useRef } from "react";
// import { motion, useScroll, useTransform, useSpring } from "motion/react";
// import { 
//   UtensilsCrossed, 
//   CreditCard, 
//   MessageSquare, 
//   Zap, 
//   ArrowRight,
//   CheckCircle2
// } from "lucide-react";

// const features = [
//   {
//     icon: CreditCard,
//     title: "Charge meals directly to rooms",
//     description:
//       "Seamlessly post restaurant charges directly to guest folios. No manual entry, no errors—just instant billing integration.",
//     gradient: "from-blue-500 via-cyan-400 to-emerald-400",
//     glow: "rgba(34, 211, 238, 0.15)",
//   },
//   {
//     icon: UtensilsCrossed,
//     title: "Manage tables in real-time",
//     description:
//       "Monitor table occupancy, reservations, and turnover rates live. Optimize seating and maximize revenue with intelligent insights.",
//     gradient: "from-indigo-500 via-purple-500 to-pink-500",
//     glow: "rgba(168, 85, 247, 0.15)",
//   },
//   {
//     icon: MessageSquare,
//     title: "Instant kitchen communication",
//     description:
//       "Orders flow directly from POS to kitchen display systems. Reduce wait times, eliminate miscommunication, and serve faster.",
//     gradient: "from-orange-500 via-red-500 to-rose-600",
//     glow: "rgba(244, 63, 94, 0.15)",
//   },
// ];

// const RestaurantPOSSection = () => {
//   const containerRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });

//   // Smoothing the scroll progress for a more "premium" feel
//   const smoothProgress = useSpring(scrollYProgress, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001
//   });

//   // Background and Header Animations
//   const bgOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
//   const headerScale = useTransform(smoothProgress, [0, 0.15], [1, 0.9]);
//   const headerOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0.5]);

//   // Card Animation Logic
//   const getCardProps = (index) => {
//     const start = 0.1 + index * 0.25;
//     const end = start + 0.2;
//     return {
//       x: useTransform(smoothProgress, [start, end], ["120%", "0%"]),
//       opacity: useTransform(smoothProgress, [start, start + 0.1], [0, 1]),
//       rotate: useTransform(smoothProgress, [start, end], [10, 0]),
//       scale: useTransform(smoothProgress, [start, end], [0.8, 1]),
//     };
//   };

//   const card1 = getCardProps(0);
//   const card2 = getCardProps(1);
//   const card3 = getCardProps(2);

//   const cards = [card1, card2, card3];

//   return (
//     <div className="bg-[#020617]">

//       <section ref={containerRef} className="relative h-[450vh]">
//         {/* Sticky Viewport */}
//         <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          
//           {/* Ultra-Premium Background Effects */}
//           <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 pointer-events-none">
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-blue-600/10 rounded-full blur-[160px]" />
//             <div className="absolute top-[20%] right-[10%] w-100 h-100 bg-purple-600/10 rounded-full blur-[120px]" />
//             <div className="absolute bottom-[20%] left-[10%] w-125 h-125 bg-emerald-600/5 rounded-full blur-[140px]" />
            
//             {/* Fine Grid Pattern */}
//             <div className="absolute inset-0 opacity-[0.03]" 
//                  style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />
//           </motion.div>

//           <div className="max-w-7xl mx-auto px-6 w-full z-10">
            
//             {/* Header Area */}
//             <motion.div 
//               style={{ scale: headerScale, opacity: headerOpacity }} 
//               className="text-center mb-16 space-y-4"
//             >
//               <motion.div 
//                 initial={{ opacity: 0, y: 10 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-md"
//               >
//                 <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
//                 <span className="text-blue-300 font-mono text-[10px] uppercase tracking-[0.2em]">
//                   4. Restaurant & POS Integration
//                 </span>
//               </motion.div>
              
//               <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
//                 Serve Faster. <br />
//                 <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-cyan-400 to-emerald-400">
//                   Bill Smarter.
//                 </span>
//               </h2>
              
//               <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
//                 Connect your restaurant directly with your hotel system—no more manual syncing. 
//                 Experience the next generation of F&B operations.
//               </p>
//             </motion.div>

//             {/* Cards Stage */}
//             <div className="relative h-112.5 flex items-center justify-center">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full">
//                 {features.map((feature, idx) => (
//                   <motion.div
//                     key={idx}
//                     style={{
//                       x: cards[idx].x,
//                       opacity: cards[idx].opacity,
//                       rotateZ: cards[idx].rotate,
//                       scale: cards[idx].scale
//                     }}
//                     className="group relative h-full"
//                   >
//                     {/* Shadow & Glow Layer */}
//                     <div className="absolute -inset-1 rounded-[2rem] bg-linear-to-br opacity-20 group-hover:opacity-40 transition-opacity blur-xl"
//                          style={{ background: `linear-gradient(to bottom right, ${feature.glow}, transparent)` }} />
                    
//                     {/* Main Card */}
//                     <div className="relative h-full bg-slate-900/40 border border-white/10 p-8 rounded-[2rem] backdrop-blur-2xl flex flex-col justify-between group-hover:border-white/20 transition-all duration-500">
                      
//                       <div>
//                         {/* Icon Box */}
//                         <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${feature.gradient} p-px mb-8 group-hover:scale-110 transition-transform duration-500`}>
//                           <div className="w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center">
//                             <feature.icon className="text-white w-6 h-6" />
//                           </div>
//                         </div>

//                         <h3 className="text-2xl font-semibold text-white mb-4 leading-snug">
//                           {feature.title}
//                         </h3>
                        
//                         <p className="text-slate-400 font-light leading-relaxed mb-6">
//                           {feature.description}
//                         </p>
//                       </div>

//                       {/* Feature Checklist (Subtle) */}
//                       <div className="space-y-3">
//                          <div className="flex items-center gap-2 text-sm text-slate-300">
//                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
//                            <span>Enterprise ready</span>
//                          </div>
//                          <div className="pt-4 flex items-center gap-2 text-blue-400 group-hover:gap-4 transition-all cursor-pointer">
//                             <span className="text-sm font-medium">Explore Feature</span>
//                             <ArrowRight className="w-4 h-4" />
//                          </div>
//                       </div>

//                       {/* Animated Border bottom */}
//                       <div className={`absolute bottom-0 left-8 right-8 h-0.5 bg-linear-to-r ${feature.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`} />
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>

//             {/* Bottom Progress Tracker */}
//             <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8">
//               {[0, 1, 2].map((i) => (
//                 <div key={i} className="relative w-16 h-0.5 bg-white/10 rounded-full overflow-hidden">
//                   <motion.div 
//                     className="absolute inset-0 bg-blue-500"
//                     style={{ 
//                       scaleX: useTransform(smoothProgress, [0.1 + i*0.25, 0.3 + i*0.25], [0, 1]),
//                       originX: 0
//                     }}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Finishing CTA or Next Section */}
//       <motion.div 
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         className="py-32 px-6 max-w-4xl mx-auto text-center"
//       >
//         <div className="p-1 rounded-[2.5rem] bg-linear-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-3xl">
//           <div className="bg-slate-950/80 rounded-[2.4rem] p-12 border border-white/5">
//              <h3 className="text-3xl font-bold text-white mb-6">Experience the OBEO Difference</h3>
//              <button className="px-10 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:bg-blue-400 hover:text-white transition-all flex items-center gap-3 mx-auto">
//                Request Custom Demo <Zap className="w-4 h-4 fill-current" />
//              </button>
//           </div>
//         </div>
//       </motion.div> 
//     </div>
//   );
// };

// export default RestaurantPOSSection;