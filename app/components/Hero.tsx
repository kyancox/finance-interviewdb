export default function Hero() {
    return (
        <div className="relative overflow-hidden bg-finance-navy pt-16 pb-32">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-finance-navy-light via-finance-navy to-black opacity-50"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <div className="inline-flex items-center rounded-full border border-finance-gold/30 bg-finance-gold/10 px-3 py-1 text-sm font-medium text-finance-gold mb-8 backdrop-blur-sm">
                    <span>🚀 New: 2025 Recruiting Cycle Questions Added</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl">
                    Your Shortcut to Acing <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-finance-gold to-yellow-200">
                        High Finance Interviews
                    </span>
                </h1>

                <p className="text-lg sm:text-xl text-finance-text-muted mb-10 max-w-2xl mx-auto">
                    Access REAL interview questions from top investment banks, hedge funds, and trading firms.
                    Crowdsourced from successful candidates at JPMorgan, Goldman Sachs, Citadel, and more.
                </p>

                <div className="w-full max-w-md relative mb-12">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-4 border border-finance-navy-light rounded-lg leading-5 bg-finance-navy-light text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-finance-gold focus:border-finance-gold sm:text-sm shadow-lg"
                        placeholder="Search companies (e.g. Goldman Sachs, Citadel)..."
                    />
                </div>

                <div className="flex flex-wrap justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Logos could go here, using text for now */}
                    <span className="text-white font-serif text-xl font-bold">J.P. Morgan</span>
                    <span className="text-white font-serif text-xl font-bold">Goldman Sachs</span>
                    <span className="text-white font-serif text-xl font-bold">Morgan Stanley</span>
                    <span className="text-white font-serif text-xl font-bold">Citadel</span>
                </div>
            </div>
        </div>
    );
}
