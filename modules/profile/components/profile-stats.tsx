import React from 'react';
import { BarChart3, Target, Clock, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';


interface ProfileStatsProps {
    submissions: { status: string }[];
    solvedCount: number;
    playlistCount: number;
}

const ProfileStats = ({ submissions, solvedCount, playlistCount }: ProfileStatsProps) => {
    const acceptedSubmissions = submissions.filter(s => s.status === 'Accepted').length;
    const successRate = submissions.length > 0 ? Math.round((acceptedSubmissions / submissions.length) * 100) : 0;

    const stats = [
        {
            icon: Target,
            label: 'Success Rate',
            value: `${successRate}%`,
        },
        {
            icon: BarChart3,
            label: 'Total Submissions',
            value: submissions.length.toString(),
        },
        {
            icon: Award,
            label: 'Problems Solved',
            value: solvedCount.toString(),
        },
        {
            icon: Clock,
            label: 'Playlists Created',
            value: playlistCount.toString(),
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <Card
                        key={index}
                        className="transition-colors hover:border-neutral-300 dark:hover:border-white/20"
                    >
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <Icon className="size-5 text-amber-500" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};

export default ProfileStats;