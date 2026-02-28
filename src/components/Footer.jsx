import { Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#0b0e14] py-12 border-t border-white/5">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-yellow-500 flex items-center justify-center text-xs font-bold text-black">R</div>
                    <span className="font-bold text-white tracking-tight">Raious Media</span>
                </div>

                <div className="flex gap-8 text-gray-500">
                    <a href="#" className="hover:text-yellow-500 transition-colors"><Instagram size={20} /></a>
                    <a href="#" className="hover:text-yellow-500 transition-colors">
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zl-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                    </a>
                    <a href="#" className="hover:text-yellow-500 transition-colors"><Linkedin size={20} /></a>
                </div>

                <div className="text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Raious Media. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
