import { motion } from "framer-motion";
import { Play } from "lucide-react";

const projects = [
  {
    title: "Neo-Fashion Launch",
    category: "Social Campaign",
    video: "/video/video6.mp4",
    size: "col-span-1 md:col-span-1 row-span-2", // Tall card
  },
  {
    title: "Tech Dashboard UI",
    category: "Visual Identity",
    video: "/videos/video2.mp4",
    size: "col-span-1 md:col-span-1",
  },
  {
    title: "Gaming Console Reveal",
    category: "Product Launch",
    video: "/videos/video3.mp4",
    size: "col-span-1 md:col-span-1",
  },
  {
    title: "Community Growth",
    category: "Data & Strategy",
    video: "/videos/video4.mp4",
    size: "col-span-1 md:col-span-2",
  },
];

const Portfolio = () => {
  return (
    <section id="work" className="py-12 bg-[#0b0e14]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-yellow-500 font-bold tracking-wider text-sm uppercase mb-2 block">
            Recent Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            We Let The Work Speak
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${project.size}`}
            >
              {/* MEDIA */}
              {project.video ? (
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              )}

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-yellow-400 text-sm font-bold mb-2 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>
              </div>

              {/* PLAY ICON */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 delay-100">
                <Play size={16} fill="currentColor" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
