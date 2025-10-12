import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface MatchingScoreCardProps {
    score: number;
    maxScore?: number;
}

export const MatchingScoreCard: React.FC<MatchingScoreCardProps> = ({
    score,
    maxScore = 100
}) => {
    const percentage = Math.round((score / maxScore) * 100);

    // Determine color based on score
    const getScoreColor = () => {
        if (percentage >= 75) return 'text-green-600';
        if (percentage >= 50) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getStrokeColor = () => {
        if (percentage >= 75) return '#16a34a'; // green-600
        if (percentage >= 50) return '#ca8a04'; // yellow-600
        return '#dc2626'; // red-600
    };

    // Calculate circle stroke
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <Card className="shadow-md">
            <CardContent className="p-4">
                <div className="text-center">
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                        Resume Score
                    </p>

                    {/* Circular Progress */}
                    <div className="relative inline-flex items-center justify-center">
                        <svg className="transform -rotate-90 w-28 h-28">
                            {/* Background circle */}
                            <circle
                                cx="56"
                                cy="56"
                                r={radius}
                                stroke="#e5e7eb"
                                strokeWidth="8"
                                fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="56"
                                cy="56"
                                r={radius}
                                stroke={getStrokeColor()}
                                strokeWidth="8"
                                fill="none"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>

                        {/* Score text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className={`text-3xl font-bold ${getScoreColor()}`}>
                                {score}
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                        out of {maxScore}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
};

export default MatchingScoreCard;

