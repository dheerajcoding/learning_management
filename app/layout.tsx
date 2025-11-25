'use client';

import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const toggleMobileNav = () => {
    const el = document.getElementById('mobile-nav');
    if (el) el.classList.toggle('hidden');
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-50 text-neutral-900`}
      >
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-indigo-100/50 bg-white/90 shadow-lg shadow-indigo-100/20">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <a href="/" className="flex items-center gap-3 group">
                  <div className="relative">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-xl group-hover:shadow-2xl transition-all duration-300 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">🎓</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse" />
                  </div>
                  <div>
                    <span className="font-bold text-2xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">NovaLearn</span>
                    <div className="text-xs text-gray-500 font-medium tracking-wide">LMS Platform</div>
                  </div>
                </a>
                <nav className="hidden md:flex items-center gap-8">
                  <a href="/catalog" className="relative group text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200">
                    <span>📚 Catalog</span>
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300" />
                  </a>
                  <a href="/student" className="relative group text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200">
                    <span>👨‍🎓 Student</span>
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300" />
                  </a>
                  <a href="/admin" className="relative group text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200">
                    <span>⚙️ Admin</span>
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300" />
                  </a>
                  <a href="/login" className="relative group text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200">
                    <span>🔑 Login</span>
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300" />
                  </a>
                  <a
                    href="/signup"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200"
                  >
                    ✨ Get Started
                  </a>
                </nav>
                <button
                  aria-label="Open Menu"
                  className="md:hidden inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 hover:from-indigo-100 hover:to-purple-100 transition-all duration-200"
                  onClick={toggleMobileNav}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-indigo-600">
                    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div id="mobile-nav" className="md:hidden hidden border-t border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30 backdrop-blur-xl">
                <div className="px-6 py-6 flex flex-col gap-4">
                  <a href="/catalog" className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-indigo-50 transition-colors duration-200">
                    <span className="text-xl">📚</span>
                    <span className="font-medium">Catalog</span>
                  </a>
                  <a href="/student" className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-indigo-50 transition-colors duration-200">
                    <span className="text-xl">👨‍🎓</span>
                    <span className="font-medium">Student</span>
                  </a>
                  <a href="/admin" className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-indigo-50 transition-colors duration-200">
                    <span className="text-xl">⚙️</span>
                    <span className="font-medium">Admin</span>
                  </a>
                  <a href="/login" className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-indigo-50 transition-colors duration-200">
                    <span className="text-xl">🔑</span>
                    <span className="font-medium">Login</span>
                  </a>
                  <a href="/signup" className="py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center font-semibold shadow-lg">
                    ✨ Get Started
                  </a>
                </div>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="relative bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl" />
              </div>
              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-indigo-400 to-purple-500 shadow-xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">🎓</span>
                      </div>
                      <div>
                        <span className="font-bold text-2xl text-white">NovaLearn</span>
                        <div className="text-sm text-indigo-300 font-medium">LMS Platform</div>
                      </div>
                    </div>
                    <p className="text-indigo-200 leading-relaxed max-w-md">
                      Empowering learners and educators worldwide with cutting-edge technology and seamless learning experiences.
                    </p>
                    <div className="flex space-x-4 mt-6">
                      <div className="flex items-center gap-2 text-indigo-300">
                        <span className="text-yellow-400">⭐</span>
                        <span className="font-semibold">4.9/5 Rating</span>
                      </div>
                      <div className="flex items-center gap-2 text-indigo-300">
                        <span className="text-green-400">👥</span>
                        <span className="font-semibold">1000+ Students</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-4">Quick Links</h3>
                    <div className="space-y-3">
                      <a href="/catalog" className="block text-indigo-300 hover:text-white transition-colors duration-200">📚 Browse Courses</a>
                      <a href="/student" className="block text-indigo-300 hover:text-white transition-colors duration-200">👨‍🎓 Student Portal</a>
                      <a href="/dashboard" className="block text-indigo-300 hover:text-white transition-colors duration-200">📊 Dashboard</a>
                      <a href="/admin" className="block text-indigo-300 hover:text-white transition-colors duration-200">⚙️ Admin Panel</a>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-4">Support</h3>
                    <div className="space-y-3">
                      <a href="#" className="block text-indigo-300 hover:text-white transition-colors duration-200">📞 Help Center</a>
                      <a href="#" className="block text-indigo-300 hover:text-white transition-colors duration-200">📝 Documentation</a>
                      <a href="#" className="block text-indigo-300 hover:text-white transition-colors duration-200">💬 Live Chat</a>
                      <a href="#" className="block text-indigo-300 hover:text-white transition-colors duration-200">📧 Contact Us</a>
                    </div>
                  </div>
                </div>
                <div className="border-t border-indigo-800/30 pt-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <p className="text-indigo-300">
                    © {new Date().getFullYear()} <span className="font-semibold text-white">NovaLearn LMS</span>. All rights reserved.
                  </p>
                  <div className="flex items-center gap-6">
                    <a href="#" className="text-indigo-300 hover:text-white transition-colors duration-200 font-medium">🔒 Privacy</a>
                    <a href="#" className="text-indigo-300 hover:text-white transition-colors duration-200 font-medium">📋 Terms</a>
                    <a href="#" className="text-indigo-300 hover:text-white transition-colors duration-200 font-medium">🎆 Support</a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
