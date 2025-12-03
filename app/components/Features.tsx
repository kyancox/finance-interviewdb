export default function Features() {
    const features = [
        {
            title: "Crowdsourced Database",
            description: "Real interview questions from candidates who have recently interviewed at top firms.",
            icon: "🤝"
        },
        {
            title: "Exclusive Insights",
            description: "Get detailed breakdowns of interview rounds, from phone screens to superdays.",
            icon: "🔍"
        },
        {
            title: "Targeted Practice",
            description: "Filter questions by role (IB, S&T, Quant) and difficulty to focus your prep.",
            icon: "🎯"
        },
        {
            title: "No Fluff",
            description: "Stop wasting time on generic questions. Practice what actually gets asked.",
            icon: "⚡"
        }
    ];

    return (
        <section className="py-24 bg-finance-navy relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Why WallStreetInterviews?</h2>
                    <p className="text-finance-text-muted max-w-2xl mx-auto">
                        We do the heavy lifting for you. Our platform aggregates authentic interview experiences
                        so you can focus on mastering the technicals and behaviorals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-finance-navy-light/50 p-6 rounded-xl border border-white/5">
                            <div className="text-4xl mb-4">{feature.icon}</div>
                            <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-finance-text-muted text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
