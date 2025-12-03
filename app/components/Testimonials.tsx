import { TESTIMONIALS } from '../lib/mockData';

export default function Testimonials() {
    return (
        <section className="py-24 bg-[#050f1e]"> {/* Slightly darker than navy */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Success Stories</h2>
                    <p className="text-finance-text-muted">
                        Join thousands of candidates who landed their dream offers.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TESTIMONIALS.map((testimonial) => (
                        <div key={testimonial.id} className="bg-finance-navy p-6 rounded-xl border border-white/5 shadow-lg">
                            <div className="flex items-center mb-4">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-finance-gold to-yellow-600 flex items-center justify-center text-white font-bold text-sm">
                                    {testimonial.role[0]}
                                </div>
                                <div className="ml-3">
                                    <p className="text-white text-sm font-medium">Candidate</p>
                                    <p className="text-finance-gold text-xs">Verified User</p>
                                </div>
                            </div>
                            <p className="text-gray-300 text-sm italic">"{testimonial.text}"</p>
                            <p className="text-finance-text-muted text-xs mt-4 font-medium uppercase tracking-wide">
                                {testimonial.role}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
