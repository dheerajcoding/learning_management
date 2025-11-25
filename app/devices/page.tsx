'use client';

type Device = {
  id: string;
  name: string;
  lastSeen: string;
  location: string;
};

const devices: Device[] = [
  { id: 'd1', name: 'Chrome on MacBook', lastSeen: 'Today, 09:42', location: 'San Francisco, US' },
  { id: 'd2', name: 'Safari on iPhone', lastSeen: 'Yesterday, 20:11', location: 'San Jose, US' },
];

export default function DevicesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-4">Manage Devices</h1>
      <p className="text-neutral-600 mb-6">You can remove devices to free up your limit.</p>
      <div className="space-y-3">
        {devices.map((d) => (
          <div key={d.id} className="rounded-lg border border-neutral-200 bg-white p-4 flex items-center justify-between">
            <div>
              <div className="font-medium">{d.name}</div>
              <div className="text-xs text-neutral-600">Last seen: {d.lastSeen} • {d.location}</div>
            </div>
            <button className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <a href="/login" className="text-indigo-600 hover:underline text-sm">Return to login</a>
      </div>
    </div>
  );
}
