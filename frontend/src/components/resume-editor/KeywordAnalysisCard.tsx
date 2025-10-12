import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import type { KeywordAnalysis } from '@/types/resumeEditorTypes';

interface KeywordAnalysisCardProps {
    keywords: KeywordAnalysis;
}

export const KeywordAnalysisCard: React.FC<KeywordAnalysisCardProps> = ({ keywords }) => {
    const keywordEntries = Object.entries(keywords);
    const presentKeywords = keywordEntries.filter(([_, count]) => count > 0);
    const missingKeywords = keywordEntries.filter(([_, count]) => count === 0);

    return (
        <Card className="shadow-md">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-gray-700">
                    Keyword Analysis
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                    {/* Present Keywords */}
                    {presentKeywords.map(([keyword, count]) => (
                        <div
                            key={keyword}
                            className="flex items-center justify-between py-1.5 px-2 rounded bg-green-50 border border-green-200"
                        >
                            <div className="flex items-center space-x-2">
                                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                                <span className="text-sm font-medium text-gray-700 capitalize">
                                    {keyword}
                                </span>
                            </div>
                            <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded">
                                {count}
                            </span>
                        </div>
                    ))}

                    {/* Missing Keywords */}
                    {missingKeywords.map(([keyword, count]) => (
                        <div
                            key={keyword}
                            className="flex items-center justify-between py-1.5 px-2 rounded bg-red-50 border border-red-200"
                        >
                            <div className="flex items-center space-x-2">
                                <X className="h-4 w-4 text-red-600 flex-shrink-0" />
                                <span className="text-sm font-medium text-gray-700 capitalize">
                                    {keyword}
                                </span>
                            </div>
                            <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                                {count}
                            </span>
                        </div>
                    ))}

                    {keywordEntries.length === 0 && (
                        <p className="text-sm text-gray-400 text-center py-4">
                            No keyword data available
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default KeywordAnalysisCard;

