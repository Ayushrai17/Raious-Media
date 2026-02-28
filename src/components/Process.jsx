import { motion } from 'framer-motion';

const steps = [
    { number: "01", title: "Discovery", desc: "We audit your current presence and define clear KPIs." },
    { number: "02", title: "Strategy", desc: "We build the content pillars and visual identity." },
    { number: "03", title: "Execution", desc: "Shooting, editing, and scheduling content." },
    { number: "04", title: "Optimization", desc: "Monthly reports and strategy refinement." }
];

const Process = () => {
    return (
        <section id="process" className="py-12 bg-[#0b0e14]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How We Work</h2>
                </div>

                <div className="grid md:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-yellow-900 via-yellow-500 to-yellow-900 opacity-30" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative text-center"
                        >
                            <div className="w-24 h-24 mx-auto bg-[#151820] rounded-full border border-yellow-500/30 flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-yellow-900/10">
                                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">{step.number}</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-[200px] mx-auto">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
