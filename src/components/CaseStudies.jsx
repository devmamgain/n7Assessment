import { motion } from "framer-motion";
import CrossImage from "../assets/CrossImage.jpg";

export default function CaseStudies() {
    return (
        <section className="bg-deep py-28 grid-glow">
            <div className="max-w-6xl mx-auto px-8">
                <h2 className="text-[44px] text-center mb-16">Our Case Studies</h2>
                <motion.div
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                    className="bg-panel rounded-xl p-10 grid md:grid-cols-2 gap-10 items-center border border-white/5"
                >
                    <div className="relative rounded-2xl overflow-hidden bg-[#0d1f39] ">
                        <img
                            src={CrossImage}
                            alt="Fintech article"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-[11px] tracking-widest text-[#2490BB] mb-3">GETTING STARTED</p>
                        <h3 className="text-[32px] leading-tight mb-6">How we help brand reach out to more people</h3>
                        <div className="flex items-center gap-2 text-[#586E84] font-bold text-[22.5px] mb-8"><svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0057 30.0114C23.2931 30.0114 30.0114 23.2931 30.0114 15.0057C30.0114 6.71828 23.2931 0 15.0057 0C6.71826 0 0 6.71828 0 15.0057C0 23.2931 6.71826 30.0114 15.0057 30.0114ZM19.687 6.99028C19.9148 6.18088 19.1293 5.70226 18.412 6.21333L8.39802 13.3472C7.62005 13.9015 7.74242 15.0057 8.58184 15.0057H11.2188V14.9853H16.3581L12.1705 16.4628L10.3245 23.0211C10.0966 23.8305 10.882 24.3091 11.5994 23.798L21.6134 16.6642C22.3914 16.1099 22.2689 15.0057 21.4296 15.0057H17.4307L19.687 6.99028Z" fill="#586E84" />
                        </svg>
                            Zoomerr</div>
                        <button className="btn-anim btn-ghost rounded-md w-full py-4 text-[12px] tracking-[0.18em] text-[#E9F4F980]">READ MORE<span className="arrow">→</span></button>
                    </div>
                </motion.div>
                <div className="flex items-center justify-between mt-10">
                    <div className="flex items-center gap-3 mx-auto">
                        <button className="icon-btn w-10 h-10 rounded-full border border-white/30 grid place-items-center">←</button>
                        <div className="flex gap-1">
                            <span className="w-6 h-1 rounded bg-[#1e90ff]" />
                            <span className="w-2 h-1 rounded bg-white/30" />
                            <span className="w-2 h-1 rounded bg-white/30" />
                        </div>
                        <button className="icon-btn w-10 h-10 rounded-full border border-white/30 grid place-items-center">→</button>
                    </div>
                    <a className="text-link" href="#">VIEW ALL <span className="arrow">→</span></a>
                </div>
            </div>
        </section>
    );
}