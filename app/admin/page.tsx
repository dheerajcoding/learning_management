'use client';

import { useState } from 'react';

type AdminTab = 'overview' | 'courses' | 'students' | 'payments' | 'settings';

export default function AdminPanel() {
  const [tab, setTab] = useState<AdminTab>('overview');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-neutral-600">Manage courses, users, and payments.</p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto">
        {(['overview','courses','students','payments','settings'] as AdminTab[]).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`px-4 py-2 rounded-md border text-sm capitalize ${
              tab === k ? 'bg-neutral-900 text-white border-neutral-900' : 'border-neutral-300 hover:bg-neutral-50'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <section className="grid md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Total Revenue</div>
            <div className="mt-2 text-3xl font-semibold">$12,450</div>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Active Students</div>
            <div className="mt-2 text-3xl font-semibold">1,204</div>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <div className="text-sm text-neutral-600">Published Courses</div>
            <div className="mt-2 text-3xl font-semibold">87</div>
          </div>
        </section>
      )}

      {tab === 'courses' && (
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="font-medium">Courses</div>
            <a href="/dashboard/instructor/courses/new" className="rounded-md bg-indigo-600 text-white px-3 py-1.5 text-sm hover:bg-indigo-500">+ New Course</a>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-4">
            <div className="text-sm text-neutral-600">Course list placeholder</div>
          </div>
        </section>
      )}

      {tab === 'students' && (
        <section className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="text-sm text-neutral-600">Student management placeholder</div>
        </section>
      )}

      {tab === 'payments' && (
        <section className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="text-sm text-neutral-600">Payment reports placeholder</div>
        </section>
      )}

      {tab === 'settings' && (
        <section className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="text-sm text-neutral-600">Platform settings placeholder</div>
        </section>
      )}
    </div>
  );
}
