'use client';

export default function PaymentSuccess() {
  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-4">✓</div>
      <h1 className="text-2xl font-bold">Payment Successful</h1>
      <p className="text-neutral-600 mt-2">Your course access has been activated.</p>
      <div className="mt-6 flex gap-3 justify-center">
        <a href="/student" className="rounded-md bg-neutral-900 text-white px-4 py-2 text-sm">Go to Dashboard</a>
        <button className="rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50">Download Invoice</button>
      </div>
    </div>
  );
}
