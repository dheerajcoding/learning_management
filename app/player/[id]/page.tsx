'use client';

export default function PlayerPage(): JSX.Element {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-lg border border-neutral-200 bg-black aspect-video relative overflow-hidden">
          <div className="absolute inset-0 grid place-items-center text-white/70 text-sm">Secure Player Placeholder</div>
          <div className="absolute top-3 right-3 text-xs text-white/60 bg-black/40 rounded px-2 py-1">user@example.com</div>
          <div className="absolute bottom-3 left-3 text-xs text-white/60 bg-black/40 rounded px-2 py-1">Auto‑resume enabled</div>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="font-medium mb-3">Lessons</div>
          <ul className="space-y-2 text-sm">
            {Array.from({ length: 10 }).map((_, i) => (
              <li key={i} className="flex items-center justify-between rounded border border-neutral-200 px-3 py-2">
                <span>{i + 1}. Lesson {i + 1}</span>
                <button className="text-indigo-600 hover:underline">Play</button>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <div className="font-medium mb-2">Resources</div>
            <ul className="text-sm text-neutral-700 space-y-1">
              <li><a className="text-indigo-600 hover:underline" href="#">Slides.pdf</a></li>
              <li><a className="text-indigo-600 hover:underline" href="#">Cheat‑sheet.pdf</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
