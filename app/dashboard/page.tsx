'use client';

import { useState } from 'react';

type TabKey = 'overview' | 'my-courses' | 'instructor';

export default function DashboardPage() {
  const [active, setActive] = useState<TabKey>('overview');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-neutral-600">Track progress, manage courses, and insights at a glance.</p>
      </div>

      <div className="mb-6 flex items-center gap-2 overflow-x-auto">
        {(['overview', 'my-courses', 'instructor'] as TabKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`px-4 py-2 rounded-md border text-sm capitalize ${
              active === k ? 'bg-neutral-900 text-white border-neutral-900' : 'border-neutral-300 hover:bg-neutral-50'
            }`}
          >
            {k.replace('-', ' ')}
          </button>
        ))}
      </div>

      {active === 'overview' && (
        <section className="grid md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Active Courses</div>
            <div className="mt-2 text-3xl font-semibold">6</div>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Hours Watched</div>
            <div className="mt-2 text-3xl font-semibold">42</div>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Quiz Avg.</div>
            <div className="mt-2 text-3xl font-semibold">88%</div>
          </div>
          <div className="md:col-span-3 rounded-lg border border-neutral-200 bg-white p-5">
            <div className="font-medium mb-3">Recent Activity</div>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>✓ Completed: React Hooks Quiz</li>
              <li>▶ Resumed: TypeScript for Beginners (Lesson 3)</li>
              <li>★ Earned badge: Consistent Learner</li>
            </ul>
          </div>
        </section>
      )}

      {active === 'my-courses' && (
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
              <div className="h-28 bg-gradient-to-br from-indigo-400 to-violet-500" />
              <div className="p-4">
                <div className="font-semibold">Course #{i + 1}</div>
                <div className="mt-2 h-2 bg-neutral-200 rounded">
                  <div className="h-2 bg-indigo-600 rounded" style={{ width: `${30 + i * 15}%` }} />
                </div>
                <div className="mt-2 text-xs text-neutral-600">{30 + i * 15}% complete</div>
              </div>
            </div>
          ))}
        </section>
      )}

      {active === 'instructor' && (
        <section className="grid lg:grid-cols-3 gap-6">
          <div className="rounded-lg border border-neutral-200 bg-white p-5 lg:col-span-2">
            <div className="font-medium mb-4">Create Course (UI only)</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Course title" />
              <select className="rounded-md border border-neutral-300 px-3 py-2 text-sm">
                <option>Category</option>
                <option>Development</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Business</option>
              </select>
              <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Price (e.g., 49)" />
              <select className="rounded-md border border-neutral-300 px-3 py-2 text-sm">
                <option>Level</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <textarea className="sm:col-span-2 rounded-md border border-neutral-300 px-3 py-2 text-sm" rows={4} placeholder="Short description" />
              <button className="sm:col-span-2 rounded-md bg-neutral-900 text-white px-4 py-2 text-sm">Save Draft</button>
            </div>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="font-medium mb-3">Tips</div>
            <ul className="text-sm text-neutral-700 space-y-2">
              <li>Keep lessons under 10 minutes.</li>
              <li>Provide downloadable resources.</li>
              <li>Add a quiz at the end of each module.</li>
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
