export default function Footer() {
    return (
        <footer className="bg-deep pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-4 gap-12">
                <div className="text-[120px] font-bold leading-none bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(180deg,#1ea7ff,#1660ff)" }}>N7</div>
                {[
                    { city: "London", lines: ["Linktia Infosystems Ltd – CB7,", "26 Main Road Sundridge,TN14 6EP,", "England, United Kingdom."] },
                    { city: "Dubai", lines: ["Linktia Infosystems Ltd –", "CB7,Jumeirah Business, Center 5", "Cluster W, Jumeirah Lakes Towers,", "Dubai, United Arab Emirates"] },
                    { city: "India", lines: ["Linktia Infosystems Ltd –", "CB7,Nirmal, Anand Nagar,", "Suncity Road, Pune,", "Maharashtra, 411041, India"] },
                ].map((a) => (
                    <div key={a.city}>
                        <h4 className="mb-3">{a.city}</h4>
                        {a.lines.map((l) => <p key={l} className="text-white/60 text-[13px] leading-relaxed">{l}</p>)}
                    </div>
                ))}
            </div>
            <div className="max-w-7xl mx-auto px-8 mt-16 grid lg:grid-cols-4 gap-12">
                <div />
                {[
                    { title: "Solutions", links: ["Core Banking CB7", "Digital Banking N7", "Open Banking", "Loan Origination System", "Loan Management System", "Digital Transformation"] },
                    { title: "N7 Banking", links: ["About Us", "Solutions", "Contact", "Company", "Careers", "Insights", "Core Team", "Brand Center"] },
                    { title: "Our Socials", links: ["LinkedIn", "X"] },
                ].map((c) => (
                    <div key={c.title}>
                        <h4 className="mb-4">{c.title}</h4>
                        <ul className="space-y-2">
                            {c.links.map((l) => (
                                <li key={l} className="footer-link text-white/60 text-[13px] flex items-center justify-between max-w-[200px]"><a href="#">{l}</a><span className="arrow">→</span></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="max-w-7xl mx-auto px-8 mt-16 text-center text-white/40 text-[11px]">
                Copyright © 2024 N7. All Rights Reserved. — Linktia Infosystems Ltd. is registered in England and Wales. Number of incorporation: 13120962
            </div>
        </footer>
    );
}