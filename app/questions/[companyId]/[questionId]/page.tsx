import { QUESTIONS, COMPANIES } from "../../../lib/mockData";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ companyId: string; questionId: string }>;
}

export default async function QuestionDetailPage({ params }: PageProps) {
    const { companyId, questionId } = await params;

    const question = QUESTIONS.find((q) => q.id === questionId);
    const company = COMPANIES.find((c) => c.id === companyId);

    if (!question || !company) {
        notFound();
    }

    return (
        <div className="bg-finance-navy min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link
                    href={`/questions/${companyId}`}
                    className="text-finance-text-muted hover:text-white mb-6 inline-flex items-center text-sm transition-colors"
                >
                    ← Back to {company.name} Questions
                </Link>

                <div className="bg-finance-navy-light border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                    <div className="p-8 border-b border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium 
                  ${question.category === 'Technical' ? 'bg-blue-900/50 text-blue-200' :
                                    question.category === 'Behavioral' ? 'bg-purple-900/50 text-purple-200' :
                                        question.category === 'Quant' ? 'bg-green-900/50 text-green-200' : 'bg-orange-900/50 text-orange-200'}`}>
                                {question.category}
                            </span>
                            <span className="text-finance-text-muted text-sm">•</span>
                            <span className="text-finance-text-muted text-sm">{question.difficulty}</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            {question.title}
                        </h1>

                        <div className="flex items-center gap-2 text-sm text-finance-text-muted">
                            <span>Reported at {company.name}</span>
                            <span>•</span>
                            <span>{question.lastReported}</span>
                        </div>
                    </div>

                    <div className="p-8 bg-[#0b1d36]">
                        <h3 className="text-lg font-semibold text-white mb-4">Description</h3>
                        <div className="prose prose-invert max-w-none">
                            <p className="text-gray-300 leading-relaxed">
                                {question.description}
                            </p>

                            {/* Mock content for "premium" feel */}
                            <div className="mt-8 p-6 bg-finance-navy border border-finance-gold/20 rounded-lg">
                                <h4 className="text-finance-gold font-semibold mb-2 flex items-center gap-2">
                                    <span>🔒</span> Premium Insight
                                </h4>
                                <p className="text-sm text-finance-text-muted mb-4">
                                    Unlock to see the most common follow-up questions and the optimal answer structure for this specific firm.
                                </p>
                                <button className="bg-finance-gold hover:bg-yellow-600 text-finance-navy font-bold py-2 px-4 rounded text-sm transition-colors w-full sm:w-auto">
                                    Unlock Solution (50 pts)
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-finance-navy-light p-6 border-t border-white/5 flex justify-between items-center">
                        <button className="text-finance-text-muted hover:text-white text-sm font-medium">
                            Report Issue
                        </button>
                        <div className="flex gap-3">
                            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors">
                                Save
                            </button>
                            <button className="px-4 py-2 bg-finance-blue hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                                Discuss
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
