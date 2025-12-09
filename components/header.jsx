import Link from 'next/link';

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-24">
            <Link href="/" className="flex items-center gap-2 no-underline">
                <span className="text-2xl">📈</span>
                <span className="text-xl font-bold text-white">StockPicker</span>
            </Link>
            <div className="ml-auto flex items-center gap-4">
                <Link href="#features" className="hidden sm:inline-flex px-3 py-2 text-neutral-300 hover:text-white">
                    Features
                </Link>
                <Link href="#testimonials" className="hidden sm:inline-flex px-3 py-2 text-neutral-300 hover:text-white">
                    Testimonials
                </Link>
                <Link href="#subscribe" className="btn">
                    Subscribe
                </Link>
            </div>
        </nav>
    );
}
