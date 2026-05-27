import { motion } from "framer-motion";
import { fadeUp } from "./shared/FadeUp";
import { solutions } from "./shared/data";

export default function Solutions() {
    return (
        <section className="bg-deep py-32 grid-glow">
            <div className="max-w-7xl mx-auto px-8 lg:flex lg:gap-20">
                <div className=" flex-1">
                    <h2 className="text-[36px] leading-[1.15] font-normal">All of our solutions are tailor-made to your needs</h2>
                    <button className="btn-anim btn-ghost rounded-md px-8 py-4 mt-10 text-[12px] tracking-[0.18em]">REQUEST DEMO<span className="arrow">→</span></button>
                </div>

                <div className="relative flex-1">

                    {/* Background glow */}
                    <div className="absolute top-1/2 right-10  -translate-y-1/2 z-0 pointer-events-none">
                        <svg width="300" viewBox="0 0 672 930" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.1" filter="url(#filter0_f_24_4031)">
                                <circle cx="478.386" cy="478.386" r="278.386" fill="url(#paint0_linear_24_4031)" />
                            </g>
                            <defs>
                                <filter id="filter0_f_24_4031" x="0" y="0" width="956.772" height="956.772" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                    <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_24_4031" />
                                </filter>
                                <linearGradient id="paint0_linear_24_4031" x1="333.216" y1="-387.128" x2="884.931" y2="-255.355" gradientUnits="userSpaceOnUse">
                                    <stop stop-color="#00B4FD" />
                                    <stop offset="1" stop-color="#003ACE" />
                                </linearGradient>
                            </defs>
                        </svg>

                    </div>

                    <div className="relative z-10 grid lg:grid-cols-2 gap-x-12 gap-y-20">
                        {solutions.map((s, i) => (
                            <motion.div
                                key={s.name}
                                initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} custom={i % 2} variants={fadeUp}
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <span className="text-3xl text-white/80">{s.icon}</span>
                                    {s.tag && <span className="text-[10px] text-white/60 tracking-widest mt-auto">{s.tag}</span>}
                                </div>
                                <h3 className="text-xl mb-4">{s.name}</h3>
                                <p className="text-white/60 text-[14px] leading-relaxed mb-6">{s.desc}</p>
                                <a className="text-link" href="#">LEARN MORE <span className="arrow">→</span></a>
                            </motion.div>
                        ))}
                    </div>


                </div>

            </div>
        </section>
    );
}