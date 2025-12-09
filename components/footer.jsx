import Link from 'next/link';

export function Footer() {
    return (
        <footer className="pt-16 pb-12 sm:pt-24 sm:pb-16 border-t border-neutral-800">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="text-xl">📈</span>
                    <span className="font-bold text-white">StockPicker</span>
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-sm text-neutral-400">
                    <Link href="/privacy" className="hover:text-white">
                        Privacy Policy
                    </Link>
                    <Link href="/terms" className="hover:text-white">
                        Terms of Service
                    </Link>
                    <Link href="mailto:contact@stockpicker.com" className="hover:text-white">
                        Contact
                    </Link>
                </div>
            </div>
            <p className="text-center text-sm text-neutral-500 mt-8">
                &copy; {new Date().getFullYear()} StockPicker. All rights reserved.
            </p>
        </footer>
    );
}
