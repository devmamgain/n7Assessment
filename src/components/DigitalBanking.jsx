import { motion } from "framer-motion";
import iPhone131 from "../assets/iPhone131.jpg";
import iPhone132 from "../assets/iPhone132.jpg";
import iPhone133 from "../assets/iPhone133.jpg";
import CTA from "./CTA";

export default function DigitalBanking() {
    return (
        <section className="bg-[#E9F4F9] text-slate-900 py-28">
            <div className="max-w-7xl mx-auto px-8 lg:flex lg:gap-20">

                <div className=" flex-1">
                    <h2 className="text-[40px] leading-[1.1]">Digital banking<br />out-of-the-box</h2>
                    <p className="mt-6 text-slate-600 text-[14px]">N7 helps your financial institution improve the client experience, automate and optimize procedures</p>
                    <button className="btn-anim rounded-md border border-slate-400 px-8 py-4 mt-8 text-[12px] tracking-[0.18em] text-[#1e90ff]">REQUEST DEMO<span className="arrow">→</span></button>
                    <div className="mt-4"><a className="text-link" href="#">LEARN MORE <span className="arrow">→</span></a></div>
                </div>
                <div className="grid lg:grid-cols-2 gap-10 items-center flex-1">

                    <motion.div
                        initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    >
                        <img
                            src={iPhone131}
                            alt="iphone13"
                            className="relative rounded-2xl w-full max-w-[360px] mx-auto z-10"

                        />

                    </motion.div>
                    <div>
                        <h3 className="font-semibold mb-3">Fully compliant with regulatory<br />requirement</h3>
                        <p className="text-slate-600 text-[13px] leading-relaxed">The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.</p>
                        <ul className="mt-6 space-y-3 text-[13px]">
                            {["Pre-integrated Security System", "Fully Compliant With Regulatory Requirement", "Digitally Connected Core"].map((t) => (
                                <li key={t} className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-[#1e90ff] text-white grid place-items-center text-[10px]">✓</span>{t}</li>
                            ))}
                        </ul>
                    </div>


                    <div>
                        <h3 className="font-semibold mb-3">No legacy IT systems</h3>
                        <p className="text-slate-600 text-[13px] leading-relaxed">Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.</p>
                        <ul className="mt-6 space-y-3 text-[13px]">
                            {["Adaptive & Intelligent API monetization", "Ambient User Experience", "Cloud-native With lower TCO"].map((t) => (
                                <li key={t} className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-[#1e90ff] text-white grid place-items-center text-[10px]">✓</span>{t}</li>
                            ))}
                        </ul>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    >
                        <img
                            src={iPhone132}
                            alt="iphone13"
                            className="relative rounded-2xl w-full max-w-[360px] mx-auto z-10"

                        />

                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    >
                        <img
                            src={iPhone133}
                            alt="iphone13"
                            className="relative rounded-2xl w-full max-w-[360px] mx-auto z-10"

                        />
                    </motion.div>
                    <div>
                        <h3 className="font-semibold mb-3">No traditional branches</h3>
                        <p className="text-slate-600 text-[13px] leading-relaxed">Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.</p>
                        <ul className="mt-6 space-y-3 text-[13px]">
                            {["Branchless & Paperless Banking", "Digital Transformation Capability", "Optimized, Adoptable and Scalable"].map((t) => (
                                <li key={t} className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-[#1e90ff] text-white grid place-items-center text-[10px]">✓</span>{t}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className="text-white">
                <CTA />
            </div>
        </section>
    );
}