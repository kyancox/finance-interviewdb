import Link from 'next/link';
import { Company } from '../lib/mockData';

interface CompanyCardProps {
    company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
    return (
        <div className="bg-finance-navy-light border border-white/5 rounded-xl p-6 hover:border-finance-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-finance-gold/10 group">
            <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-finance-navy rounded-lg flex items-center justify-center text-3xl mb-4 shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    {company.logo}
                </div>

                <h3 className="text-white font-bold text-lg mb-1">{company.name}</h3>

                <p className="text-finance-gold text-sm font-medium mb-6">
                    {company.resourceCount} interview resources
                </p>

                <Link
                    href={`/questions/${company.id}`}
                    className="w-full block bg-white/5 hover:bg-finance-blue text-white text-sm font-medium py-2.5 rounded-lg transition-colors border border-white/10 hover:border-transparent"
                >
                    View Resources
                </Link>
            </div>
        </div>
    );
}
