import { motion } from 'framer-motion';
import { Instagram, Video, BarChart, Users, ArrowRight } from 'lucide-react';

const services = [
    {
        icon: <Instagram size={32} />,
        title: "Social Mgmt",
        desc: "Full-service account handling. From captioning to community management, we engage your audience 24/7.",
        color: "from-pink-500 to-rose-500"
    },
    {
        icon: <Video size={32} />,
        title: "Video Editing",
        desc: "High-retention Reels & TikToks. We edit for watch time, using trending audio and snappy cuts.",
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: <BarChart size={32} />,
        title: "Content Strategy",
        desc: "Data-backed roadmaps. We analyze competitors and trends to build a winning content calendar.",
        color: "from-purple-500 to-indigo-500"
    },
    {
        icon: <Users size={32} />,
        title: "Influencers",
        desc: "Authentic partnerships. We connect your brand with creators who actually align with your values.",
        color: "from-green-500 to-emerald-500"
    }
];

const Services = () => {
    return (
        <section id="services" className="py-12 bg-[#0b0e14] relative">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <span className="text-yellow-500 font-bold tracking-wider text-sm uppercase mb-2 block">Our Expertise</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Services</h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-3xl bg-[#151820] border border-white/5 hover:border-white/10 transition-all hover:bg-[#1a1d26] relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-[60px] transition-opacity`} />

                            <div className="mb-6 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
