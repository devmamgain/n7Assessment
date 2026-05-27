export default function Nav() {
    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 ">
            <div className="bg-[#2F2F2FB2] rounded-[12px] pl-6 pr-2 py-2 flex items-center gap-8 text-[13px]">
                <span className="font-semibold text-lg tracking-tight">N7</span>
                <nav className="flex items-center gap-6 text-white/80 tracking-[0.08em]">
                    <a className="nav-link flex items-center gap-1 hover:text-white" href="#">SOLUTIONS <span className="opacity-60">▾</span></a>
                    <a className="nav-link flex items-center gap-1 hover:text-white" href="#">RESOURCES <span className="opacity-60">▾</span></a>
                    <a className="nav-link hover:text-white" href="#">ABOUT US</a>
                </nav>
                <button className="btn-anim btn-ghost rounded-[6px] border border-white/40 px-5 py-2 text-[12px] tracking-[0.14em]">REQUEST DEMO<span className="arrow">→</span></button>
            </div>
        </div>
    );
}