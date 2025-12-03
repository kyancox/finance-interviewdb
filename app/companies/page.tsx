import CompanyCard from "../components/CompanyCard";
import { COMPANIES } from "../lib/mockData";

export default function CompaniesPage() {
    return (
        <div className="bg-finance-navy min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h1 className="text-3xl font-bold text-white mb-4">All Companies</h1>
                    <p className="text-finance-text-muted max-w-2xl">
                        Browse interview resources for top investment banks, hedge funds, and trading firms.
                    </p>

                    <div className="mt-8 relative max-w-md">
                        <input
                            type="text"
                            className="block w-full pl-4 pr-3 py-3 border border-finance-navy-light rounded-lg leading-5 bg-finance-navy-light text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-finance-gold focus:border-finance-gold sm:text-sm"
                            placeholder="Filter companies..."
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {COMPANIES.map((company) => (
                        <CompanyCard key={company.id} company={company} />
                    ))}
                </div>
            </div>
        </div>
    );
}
