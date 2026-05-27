export default function Marquee() {
    const items = ["N7", "Say", "👋", "to the new way of banking", "CB7"];


    const Cluster = () => (
        <>
            {items.map((t, i) => (
                <span key={i} className="flex items-center gap-12 text-[40px] font-medium text-slate-900">
                    <span className={t === "N7" || t === "CB7" ? "text-[#1e90ff]" : ""}>{t}</span>
                    <span className="text-slate-400 text-3xl">✷</span>
                </span>
            ))}
        </>
    );
    return (
        <div className="bg-white py-8 marquee">
            <div className="marquee-track">
                <div className="flex items-center gap-12 pr-12"><Cluster /></div>
                <div className="flex items-center gap-12 pr-12"><Cluster /></div>
            </div>
        </div>
    );
}