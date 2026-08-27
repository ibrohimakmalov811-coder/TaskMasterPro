'use strict';
'use client';

import React, { useEffect, useRef } from 'react';
import { Task } from '../types';

interface ProductivityStatsProps {
  tasks: Task[];
}

export default function ProductivityStats({ tasks }: ProductivityStatsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const urgent = tasks.filter((t) => t.priority === 'Urgent' || t.priority === 'High').length;
  const velocity = total > 0 ? Math.round((completed / total) * 100) : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.parentElement?.clientWidth || 500;
    const height = 220;
    canvas.width = width;
    canvas.height = height;

    const categories = ['Frontend', 'Backend', 'Design', 'Bugfix', 'DevOps'] as const;
    const counts = categories.map((cat) => tasks.filter((t) => t.category === cat).length);
    const maxCount = Math.max(...counts, 1);
    const colors = ['#06b6d4', '#8b5cf6', '#ec4899', '#f43f5e', '#10b981'];

    ctx.clearRect(0, 0, width, height);

    const padding = 30;
    const barWidth = (width - padding * 2) / categories.length - 16;

    categories.forEach((cat, idx) => {
      const val = counts[idx];
      const barH = (val / maxCount) * (height - 70);
      const x = padding + idx * (barWidth + 16);
      const y = height - 35 - barH;

      ctx.fillStyle = colors[idx];
      ctx.beginPath();
      // Safe fallback for roundRect
      if (ctx.roundRect) {
        ctx.roundRect(x, y, barWidth, barH, 6);
      } else {
        ctx.rect(x, y, barWidth, barH);
      }
      ctx.fill();

      // Number on top
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(val.toString(), x + barWidth / 2, y - 8);

      // Label below
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.fillText(cat, x + barWidth / 2, height - 12);
    });
  }, [tasks]);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md">
          <span className="text-xs text-gray-400 font-semibold">Total Pipeline Tasks</span>
          <div className="text-3xl font-extrabold text-white font-mono mt-1">{total}</div>
          <span className="text-xs text-gray-400">Across all columns</span>
        </div>
        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md">
          <span className="text-xs text-gray-400 font-semibold">Completion Velocity</span>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono mt-1">{velocity}%</div>
          <span className="text-xs text-emerald-400 font-bold">{completed} tasks done</span>
        </div>
        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md">
          <span className="text-xs text-gray-400 font-semibold">In Progress</span>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono mt-1">{inProgress}</div>
          <span className="text-xs text-cyan-400">Active engineering</span>
        </div>
        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md">
          <span className="text-xs text-gray-400 font-semibold">High / Urgent Tasks</span>
          <div className="text-3xl font-extrabold text-rose-400 font-mono mt-1">{urgent}</div>
          <span className="text-xs text-rose-400 font-bold">Needs immediate focus</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md">
          <h3 className="text-base font-bold text-white mb-2">Category Workload Distribution</h3>
          <div className="h-56 w-full">
            <canvas ref={canvasRef} className="w-full h-full"></canvas>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#121a2b]/70 border border-white/10 backdrop-blur-md space-y-4">
          <h3 className="text-base font-bold text-white mb-2">Pipeline Status Breakdown</h3>
          {(['todo', 'in-progress', 'review', 'completed'] as const).map((st) => {
            const count = tasks.filter((t) => t.status === st).length;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            const colors = {
              todo: 'bg-amber-400',
              'in-progress': 'bg-cyan-400',
              review: 'bg-purple-400',
              completed: 'bg-emerald-400',
            };
            return (
              <div key={st} className="space-y-1 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="capitalize">{st.replace('-', ' ')} ({count} tasks)</span>
                  <span className="text-gray-400">{pct}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${colors[st]}`} style={{ width: `${pct}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
