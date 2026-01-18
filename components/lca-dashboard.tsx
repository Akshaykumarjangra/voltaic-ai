/**
 * LCA Dashboard Components using Recharts
 * Visualizes sustainability metrics for battery materials
 */
'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';
import { Leaf, AlertTriangle, Minus } from 'lucide-react';

interface LCAGaugeProps {
    score: number; // 0-100
    label?: string;
}

export function LCAGauge({ score, label }: LCAGaugeProps) {
    // Determine color based on score
    const getColor = (score: number) => {
        if (score > 75) return '#14b8a6'; // Teal - Eco-Friendly
        if (score >= 40) return '#eab308'; // Yellow - Neutral
        return '#ef4444'; // Red - Hazard Risk
    };

    const getIcon = (score: number) => {
        if (score > 75) return <Leaf className="w-8 h-8 text-teal-400" />;
        if (score >= 40) return <Minus className="w-8 h-8 text-yellow-400" />;
        return <AlertTriangle className="w-8 h-8 text-red-400" />;
    };

    const data = [
        { name: 'Score', value: score },
        { name: 'Remaining', value: 100 - score },
    ];

    const color = getColor(score);

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            startAngle={180}
                            endAngle={0}
                            innerRadius={60}
                            outerRadius={80}
                            dataKey="value"
                            stroke="none"
                        >
                            <Cell fill={color} />
                            <Cell fill="#1e293b" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {getIcon(score)}
                    <div className="text-4xl font-bold text-slate-200 mt-2">{score}</div>
                    <div className="text-slate-500 text-sm">/ 100</div>
                </div>
            </div>

            {label && (
                <div className="text-center mt-4">
                    <p className="text-slate-400 text-sm">{label}</p>
                </div>
            )}
        </div>
    );
}

interface LCARadarProps {
    materialName: string;
    greenScore: number;
}

export function LCARadar({ materialName, greenScore }: LCARadarProps) {
    // Calculate derived metrics from green score
    // These are estimations based on the green score algorithm
    const safety = Math.min(100, greenScore + (greenScore > 60 ? 10 : -10));
    const recyclability = greenScore > 60 ? greenScore : greenScore * 0.8;
    const cost = 100 - greenScore * 0.5; // Lower score = higher cost (inverse)
    const performance = greenScore > 50 ? 75 : 65; // Simplified
    const lifespan = greenScore > 60 ? 80 : 70;

    const data = [
        { subject: 'Safety', value: safety, fullMark: 100 },
        { subject: 'Recyclability', value: recyclability, fullMark: 100 },
        { subject: 'Performance', value: performance, fullMark: 100 },
        { subject: 'Lifespan', value: lifespan, fullMark: 100 },
        { subject: 'Cost-Effective', value: cost, fullMark: 100 },
    ];

    return (
        <div>
            <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={data}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                        angle={90}
                        domain={[0, 100]}
                        tick={{ fill: '#64748b' }}
                    />
                    <Radar
                        name={materialName}
                        dataKey="value"
                        stroke="#14b8a6"
                        fill="#14b8a6"
                        fillOpacity={0.6}
                    />
                    <Legend
                        wrapperStyle={{ color: '#94a3b8' }}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}

interface EcoLabelBadgeProps {
    label: 'Eco-Friendly' | 'Neutral' | 'Hazard Risk';
}

export function EcoLabelBadge({ label }: EcoLabelBadgeProps) {
    const styles = {
        'Eco-Friendly': {
            bg: 'from-teal-500/20 to-green-500/20',
            border: 'border-teal-500/50',
            text: 'text-teal-300',
            icon: <Leaf className="w-4 h-4" />,
        },
        'Neutral': {
            bg: 'from-yellow-500/20 to-orange-500/20',
            border: 'border-yellow-500/50',
            text: 'text-yellow-300',
            icon: <Minus className="w-4 h-4" />,
        },
        'Hazard Risk': {
            bg: 'from-red-500/20 to-rose-500/20',
            border: 'border-red-500/50',
            text: 'text-red-300',
            icon: <AlertTriangle className="w-4 h-4" />,
        },
    };

    const style = styles[label];

    return (
        <div className={`px-4 py-2 bg-gradient-to-r ${style.bg} border ${style.border} rounded-full flex items-center gap-2`}>
            {style.icon}
            <span className={`font-bold text-sm ${style.text}`}>{label}</span>
        </div>
    );
}

interface CO2BadgeProps {
    greenScore: number;
}

export function CO2Badge({ greenScore }: CO2BadgeProps) {
    // Estimate CO2 impact based on green score
    const getImpact = (score: number): { level: string; color: string; estimate: string } => {
        if (score > 75) return {
            level: 'Low Carbon Footprint',
            color: 'text-teal-300',
            estimate: '<50 kg CO₂/kWh'
        };
        if (score >= 40) return {
            level: 'Moderate Carbon',
            color: 'text-yellow-300',
            estimate: '50-100 kg CO₂/kWh'
        };
        return {
            level: 'High Carbon Impact',
            color: 'text-red-300',
            estimate: '>100 kg CO₂/kWh'
        };
    };

    const impact = getImpact(greenScore);

    return (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="text-slate-400 text-sm mb-1">Estimated CO₂ Impact</div>
            <div className={`text-lg font-bold ${impact.color}`}>{impact.level}</div>
            <div className="text-slate-500 text-xs mt-1">{impact.estimate}</div>
        </div>
    );
}
