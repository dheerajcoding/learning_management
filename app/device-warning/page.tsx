'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [role, setRole] = useState<'student' | 'admin' | 'instructor'>('student');

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-neutral-600">Sign in to continue learning or managing courses</p>
      </div>

      <div className="rounded-lg border border-neutral-200 bg-white p-6 space-y-4">
        <div className="flex gap-2">
          {(['student', 'instructor', 'admin'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex-1 rounded-md border px-3 py-2 text-sm capitalize ${
                role === r ? 'bg-neutral-900 text-white border-neutral-900' : 'border-neutral-300 hover:bg-neutral-50'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Email" />
        <input className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Password" type="password" />
        <button
          onClick={() => {
            if (role === 'admin' || role === 'instructor') window.location.href = '/admin';
            else window.location.href = '/student';
          }}
          className="w-full rounded-md bg-neutral-900 text-white px-4 py-2 text-sm"
        >
          Log in
        </button>
        <div className="text-sm text-center">
          New here? <a href="/signup" className="text-indigo-600 hover:underline">Create an account</a>
        </div>
        <div className="text-xs text-neutral-500 text-center">Role is detected after login in a real app. Here it's a selector for demo.</div>
      </div>
    </div>
  );
}
