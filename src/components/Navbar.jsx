import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 transition-all duration-300 bg-opacity-80 backdrop-blur-md border-b border-white/10" style={{ backgroundColor: 'rgba(11, 14, 20, 0.8)' }}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                        <span className="font-bold text-black text-lg">R</span>
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">Raious</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#about" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm font-bold cursor-pointer">About</a>
                    <a href="#services" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm font-medium cursor-pointer">Services</a>
                    <a href="#work" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm font-medium cursor-pointer">Work</a>
                    <a href="#process" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm font-medium cursor-pointer">Process</a>

                    <a href="https://calendly.com/raiousmedia/30min" className="bg-yellow-500 hover:bg-yellow-400 text-black px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.5)] cursor-pointer inline-block">
                        Let's Talk
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex flex-col gap-4">
                    <a href="#about" className="text-gray-300 hover:text-yellow-500 py-2 font-medium cursor-pointer" onClick={() => setIsOpen(false)}>About</a>
                    <a href="#services" className="text-gray-300 hover:text-yellow-500 py-2 font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Services</a>
                    <a href="#work" className="text-gray-300 hover:text-yellow-500 py-2 font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Work</a>
                    <a href="#process" className="text-gray-300 hover:text-yellow-500 py-2 font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Process</a>
                    <a href="https://calendly.com/raiousmedia/30min" className="bg-yellow-500 text-black w-full py-3 rounded-xl font-bold mt-2 hover:bg-yellow-400 transition-colors block text-center" onClick={() => setIsOpen(false)}>
                        Let's Talk
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
