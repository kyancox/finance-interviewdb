import { COMPANIES, QUESTIONS } from "../../lib/mockData";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ companyId: string }>;
}

export default async function CompanyQuestionsPage({ params }: PageProps) {
    const { companyId } = await params;
    const company = COMPANIES.find((c) => c.id === companyId);

    if (!company) {
        notFound();
    }

    const questions = QUESTIONS.filter((q) => q.companyId === companyId);

    return (
        <div className="bg-finance-navy min-h-screen pb-20">
            {/* Header */}
            <div className="bg-finance-navy-light border-b border-white/5 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-finance-navy rounded-xl flex items-center justify-center text-4xl shadow-lg border border-white/10">
                            {company.logo}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">{company.name}</h1>
                            <div className="flex items-center gap-4 text-sm text-finance-text-muted">
                                <span>{company.resourceCount} Resources</span>
                                <span>•</span>
                                <span>Updated this week</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Filters */}
                    <div className="hidden lg:block space-y-6">
                        <div>
                            <h3 className="text-white font-semibold mb-3">Filters</h3>
                            <div className="space-y-2">
                                {['Technical', 'Behavioral', 'Quant', 'Market'].map((filter) => (
                                    <label key={filter} className="flex items-center space-x-2 text-finance-text-muted hover:text-white cursor-pointer">
                                        <input type="checkbox" className="rounded border-gray-600 bg-finance-navy text-finance-gold focus:ring-finance-gold" />
                                        <span>{filter}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Question List */}
                    <div className="lg:col-span-3">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold text-white">Interview Questions</h2>
                            <button className="bg-finance-gold hover:bg-yellow-600 text-finance-navy font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                                Unlock All
                            </button>
                        </div>

                        <div className="space-y-4">
                            {questions.length > 0 ? (
                                questions.map((question) => (
                                    <Link
                                        key={question.id}
                                        href={`/questions/${companyId}/${question.id}`}
                                        className="block bg-finance-navy-light border border-white/5 rounded-xl p-6 hover:border-finance-gold/30 transition-all cursor-pointer group"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex items-center gap-3">
                                                <span className={`px-2 py-1 rounded text-xs font-medium 
                          ${question.category === 'Technical' ? 'bg-blue-900/50 text-blue-200' :
                                                        question.category === 'Behavioral' ? 'bg-purple-900/50 text-purple-200' :
                                                            question.category === 'Quant' ? 'bg-green-900/50 text-green-200' : 'bg-orange-900/50 text-orange-200'}`}>
                                                    {question.category}
                                                </span>
                                                <span className="text-finance-text-muted text-xs">{question.lastReported}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-finance-text-muted">Freq:</span>
                                                <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${question.frequency === 'High' ? 'bg-finance-gold w-full' : question.frequency === 'Medium' ? 'bg-finance-gold w-2/3' : 'bg-finance-gold w-1/3'}`}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>

                                        <h3 className="text-lg font-medium text-white mb-2 group-hover:text-finance-gold transition-colors">
                                            {question.title}
                                        </h3>

                                        <p className="text-finance-text-muted text-sm line-clamp-2">
                                            {question.description}
                                        </p>
                                    </Link>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-finance-navy-light rounded-xl border border-white/5">
                                    <p className="text-finance-text-muted">No questions found for this company yet.</p>
                                    <button className="mt-4 text-finance-gold hover:underline text-sm">Submit a question</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
