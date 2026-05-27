import { motion } from "framer-motion";
import CrossImage from "../assets/CrossImage.jpg";

export default function Insights() {
    const cards = [
        "How to transition from a traditional to a digital bank",
        "How to transition from a traditional to a digital bank",
    ];

    return (
        <section className="relative overflow-hidden bg-deep py-20 lg:py-28 grid-glow">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-8 xl:gap-10 items-start">

                    {/* LEFT CONTENT */}
                    <div className="flex flex-col justify-between h-full">
                        <div className="max-w-[520px]">
                            <p className="text-white/45 tracking-[0.25em] text-[11px] mb-5">
                                INSIGHTS
                            </p>

                            <h2 className="text-[34px] sm:text-[42px] lg:text-[54px] leading-[1.05] font-medium tracking-[-0.03em]">
                                Get yourself up-to-speed on all the things happening in fintech
                            </h2>

                            <button className="btn-anim btn-ghost rounded-xl px-7 sm:px-8 py-4 mt-8 text-[11px] sm:text-[12px] tracking-[0.22em]">
                                INSIGHTS
                                <span className="arrow ml-2">→</span>
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* FEATURED CARD */}
                        <motion.article
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="lg:col-span-2 relative overflow-hidden rounded-[28px]  bg-[#01141B] backdrop-blur-xl p-5 sm:p-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6 items-center">

                                <div className="relative rounded-xl overflow-hidden bg-[#0d1f39] ">
                                    <img
                                        src={CrossImage}
                                        alt="Fintech article"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex flex-col h-full justify-between">
                                    <div>
                                        <p className="text-[10px] sm:text-[11px] tracking-[0.22em] text-white/45 mb-3">
                                            GETTING STARTED
                                        </p>

                                        <h3 className="text-[24px] sm:text-[28px] leading-[1.15] tracking-[-0.03em]">
                                            How to transition from a traditional to a digital bank
                                        </h3>


                                    </div>

                                    <div className="mt-7">
                                        <div className="text-[11px] text-white/40 mb-5">
                                            David Grohl · 17/08/24
                                        </div>

                                        <button className="btn-anim btn-ghost rounded-xl w-full py-3.5 text-[11px] tracking-[0.22em]">
                                            READ MORE
                                            <span className="arrow ml-2">→</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.article>

                        {/* SMALL CARDS */}
                        {cards.map((t, i) => (
                            <motion.article
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: i * 0.1 }}
                                whileHover={{ y: -6 }}
                                className="group rounded-[24px] bg-[#01141B] backdrop-blur-xl p-6 flex flex-col justify-between min-h-[260px]"
                            >
                                <div>
                                    <p className="text-[10px] sm:text-[11px] tracking-[0.22em] text-white/45 mb-3">
                                        GETTING STARTED
                                    </p>

                                    <h3 className="text-[22px] leading-[1.2] tracking-[-0.03em] transition-opacity duration-300 group-hover:opacity-90">
                                        {t}
                                    </h3>
                                </div>

                                <div className="mt-8">
                                    <div className="text-[11px] text-white/40 mb-5">
                                        David Smith · 17/06/24
                                    </div>

                                    <button className="btn-anim btn-ghost rounded-xl w-full py-3.5 text-[11px] tracking-[0.22em]">
                                        READ MORE
                                        <span className="arrow ml-2">→</span>
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>

                {/* BOTTOM LINK */}
                <div className="flex justify-center lg:justify-end mt-12">
                    <a
                        href="#"
                        className="text-sm tracking-[0.2em] text-white/70 hover:text-white transition-colors"
                    >
                        READ ALL INSIGHTS
                        <span className="ml-2">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}