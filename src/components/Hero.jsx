import { motion } from 'framer-motion';
import { ArrowRight, Play, TrendingUp, Zap, Activity, Globe, Layers } from 'lucide-react';

const Hero = () => {
    return (
        <section id="about" className="relative min-h-screen pt-24 pb-12 overflow-hidden flex items-center">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10 -translate-x-1/3 translate-y-1/4" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 w-fit">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">Accepting New Clients</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
                        We Grow Brands <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">
                            Through Social
                        </span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
                        The agency for Gen-Z speed and modern brand storytelling. We turn passive scrollers into active community members.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <a href="https://calendly.com/raiousmedia/30min" className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)] flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto">
                            Start Your Project
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a href="#work" className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white font-medium transition-all flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto">
                            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform text-yellow-400">
                                <Play size={14} fill="currentColor" />
                            </span>
                            View Showreel
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-4 text-sm text-gray-400 font-medium">
                        <p>TRUSTED BY</p>
                        <div className="flex -space-x-3">
                            {[Zap, Activity, Globe, Layers].map((Icon, i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0b0e14] bg-gray-800 flex items-center justify-center text-white/50 hover:text-white hover:scale-110 hover:z-10 transition-all cursor-pointer shadow-lg">
                                    <Icon size={18} fill="currentColor" className="opacity-80 hover:opacity-100" />
                                </div>
                            ))}
                        </div>
                        <span>+12 others</span>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    className="relative mt-12 lg:mt-0"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Phone Mockup Frame */}
                    <div className="relative z-10 w-full max-w-[280px] sm:max-w-[320px] aspect-[9/19] mx-auto bg-gray-900 rounded-[2.5rem] border-[6px] border-gray-800 shadow-2xl overflow-hidden transform rotate-[-3deg] hover:rotate-0 transition-all duration-500">
                        {/* Mock Content */}
                        <div className="absolute inset-0 bg-black">
                             <video 
                                className="w-full h-full object-cover"
                                autoPlay 
                                loop 
                                muted 
                                playsInline
                                src="https://videos.pexels.com/video-files/4458420/4458420-uhd_2160_3840_25fps.mp4" 
                            />
                            
                            {/* Overlay Elements */}
                            <div className="absolute bottom-8 left-6 right-6 z-20">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-xs font-bold text-black">R</div>
                                    <span className="text-sm font-medium text-white shadow-black drop-shadow-md">@raiousmedia</span>
                                </div>
                                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                                    <div className="h-full w-2/3 bg-yellow-500 rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Cards */}
                    <motion.div
                        className="absolute top-1/3 -right-6 bg-[#151820]/90 backdrop-blur border border-white/10 p-5 rounded-2xl shadow-xl z-20"
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-500">
                                <TrendingUp size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400">Engagement Rate</p>
                                <p className="text-xl font-bold">+142%</p>
                            </div>
                        </div>
                        <div className="h-1.5 w-32 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-yellow-500 rounded-full" />
                        </div>
                    </motion.div>

                    <motion.div
                        className="absolute bottom-20 -left-6 bg-[#151820]/90 backdrop-blur border border-white/10 p-4 rounded-2xl shadow-xl z-20 max-w-[180px]"
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <p className="text-xs font-medium">Viral Campaign</p>
                        </div>
                        <p className="text-sm text-gray-300">"The engagement on this reel is insane! 🚀"</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
