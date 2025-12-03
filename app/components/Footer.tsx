import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-finance-navy border-t border-finance-navy-light py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🏛️</span>
                            <span className="font-bold text-xl tracking-tight text-white">
                                WallStreet<span className="text-finance-gold">Interviews</span>
                            </span>
                        </Link>
                        <p className="text-finance-text-muted text-sm max-w-xs">
                            Crowdsourced Interview Question Bank for Job Seekers in the Finance Industry.
                            Victory is reserved for those who are willing to pay its price.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <li><Link href="/companies" className="text-finance-text-muted hover:text-finance-gold text-sm">Interview Questions</Link></li>
                            <li><Link href="#" className="text-finance-text-muted hover:text-finance-gold text-sm">Interview Guides</Link></li>
                            <li><Link href="#" className="text-finance-text-muted hover:text-finance-gold text-sm">Salary Insights</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-finance-text-muted hover:text-finance-gold text-sm">About Us</Link></li>
                            <li><Link href="#" className="text-finance-text-muted hover:text-finance-gold text-sm">Terms of Service</Link></li>
                            <li><Link href="#" className="text-finance-text-muted hover:text-finance-gold text-sm">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-finance-navy-light flex flex-col md:flex-row justify-between items-center">
                    <p className="text-finance-text-muted text-sm">
                        © 2025 WallStreetInterviews. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {/* Social icons could go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
