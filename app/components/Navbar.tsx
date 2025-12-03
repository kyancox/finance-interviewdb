import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="border-b border-finance-navy-light bg-finance-navy/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl">🏛️</span>
                            <span className="font-bold text-xl tracking-tight text-white">
                                WallStreet<span className="text-finance-gold">Interviews</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/companies" className="text-gray-300 hover:text-finance-gold transition-colors text-sm font-medium">
                            Interview Resources
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-finance-gold transition-colors text-sm font-medium">
                            Features
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-finance-gold transition-colors text-sm font-medium">
                            Testimonials
                        </Link>
                        <Link href="#" className="text-gray-300 hover:text-finance-gold transition-colors text-sm font-medium">
                            FAQ
                        </Link>
                    </div>

                    <div className="flex items-center">
                        <button className="bg-finance-blue hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                            Log In
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
