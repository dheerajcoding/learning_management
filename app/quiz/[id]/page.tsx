'use client';

export default function ProfilePage(): JSX.Element {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-4">Your Profile</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 rounded-lg border border-neutral-200 bg-white p-6 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Full name" />
            <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Email" />
            <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Phone" />
            <input className="rounded-md border border-neutral-300 px-3 py-2 text-sm" placeholder="Country" />
          </div>
          <button className="rounded-md bg-neutral-900 text-white px-4 py-2 text-sm">Save Changes</button>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <div className="font-medium mb-2">Purchase History</div>
          <ul className="text-sm text-neutral-700 space-y-2">
            <li>• Advanced React – $79 – Paid</li>
            <li>• TS Basics – $49 – Refunded</li>
          </ul>
          <a href="/devices" className="mt-4 inline-block text-indigo-600 text-sm hover:underline">Manage Devices</a>
        </div>
      </div>
    </div>
  );
}
