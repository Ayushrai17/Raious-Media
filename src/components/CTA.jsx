import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section id="contact" className="py-16 bg-[#0b0e14]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-[2.5rem] bg-yellow-500 p-8 md:p-24 text-center relative overflow-hidden"
                >
                    {/* Background Patterns */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/30 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-orange-500/30 rounded-full blur-[80px]" />

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold text-black mb-6 leading-tight">
                            Ready to blow up?
                        </h2>
                        <p className="text-xl text-black/80 mb-10 max-w-2xl mx-auto font-medium">
                            Stop posting into the void. Let’s build a social presence that actually converts.
                        </p>

                        <form 
                            className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto"
                            onSubmit={(e) => {
                                e.preventDefault();
                                window.location.href = "https://calendly.com/raiousmedia/30min";
                            }}
                        >
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                className="px-6 py-4 rounded-full bg-black/10 border border-black/10 text-black placeholder-black/60 focus:outline-none focus:bg-white/40 w-full backdrop-blur-sm transition-all shadow-inner"
                            />
                            <button 
                                type="submit"
                                className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-900 transition-colors shadow-lg shadow-black/20 whitespace-nowrap cursor-pointer"
                            >
                                Get Started
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
