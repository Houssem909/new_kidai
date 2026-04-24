import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardPanelProps {
  onAnalyzeClick: () => void;
}

// Dummy data for demonstration
const scoreData = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 78 },
  { subject: 'History', score: 92 },
];

const absenceData = [
  { name: 'Present', value: 88 },
  { name: 'Absent', value: 12 },
];

const COLORS = ['#10b981', '#f97316'];

export default function DashboardPanel({ onAnalyzeClick }: DashboardPanelProps) {
  return (
    <div className="dashboard-panel p-6 flex flex-col gap-6">
      {/* Top AI Analysis */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Let our AI analyze your performance
        </h2>
        <button
          onClick={onAnalyzeClick}
          className="bg-purple-500 text-white px-4 py-2 rounded-xl hover:bg-purple-600 transition"
        >
          Analyze now
        </button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow">
          <h3 className="font-semibold text-lg mb-4">Scores</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={scoreData}>
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow">
          <h3 className="font-semibold text-lg mb-4">Attendance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={absenceData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={60}
                label
              >
                {absenceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Other stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Rank" value="5 / 120" />
        <StatCard label="Behavior" value="Excellent" />
        <StatCard label="Average Score" value="85%" />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-3xl p-4 shadow flex flex-col items-center">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-xl font-bold text-slate-800 mt-2">{value}</p>
    </div>
  );
}
