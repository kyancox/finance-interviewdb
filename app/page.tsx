import Hero from "./components/Hero";
import CompanyCard from "./components/CompanyCard";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import { COMPANIES } from "./lib/mockData";
import Link from "next/link";

export default function Home() {
  // Show only top 8 companies on homepage
  const featuredCompanies = COMPANIES.slice(0, 8);

  return (
    <div className="flex flex-col gap-0">
      <Hero />

      <section className="py-20 bg-finance-navy relative z-10 -mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Explore Companies</h2>
              <p className="text-finance-text-muted mt-1">Curated resources from top financial institutions</p>
            </div>
            <Link href="/companies" className="text-finance-gold hover:text-white transition-colors text-sm font-medium">
              View All Companies →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      <Features />
      <Testimonials />
    </div>
  );
}
