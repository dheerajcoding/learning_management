export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 text-sm text-indigo-700 shadow-sm hover:shadow-md transition-all duration-300">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 animate-pulse" /> 
              <span className="font-medium">✨ New: Course subscriptions</span>
            </div>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
              Learn, teach, and grow with a next‑gen LMS
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Create stunning courses, manage students, and deliver secure streaming with device limits built in. 
              <span className="text-indigo-600 font-semibold">Your learning journey starts here.</span>
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="/catalog"
                className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 text-base font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200"
              >
                <span>🚀 Explore Courses</span>
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-xl border-2 border-indigo-200 bg-white px-8 py-4 text-base font-semibold text-indigo-600 hover:bg-indigo-50 hover:border-indigo-300 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                📊 Go to Dashboard
              </a>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="text-3xl font-bold text-indigo-600 mb-1">1k+</div>
                <div className="text-gray-600 font-medium">Happy Students</div>
                <div className="text-2xl mt-1">👨‍🎓</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="text-3xl font-bold text-purple-600 mb-1">250+</div>
                <div className="text-gray-600 font-medium">Expert Courses</div>
                <div className="text-2xl mt-1">📚</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="text-3xl font-bold text-pink-600 mb-1">4.9/5</div>
                <div className="text-gray-600 font-medium">Avg. Rating</div>
                <div className="text-2xl mt-1">⭐</div>
              </div>
            </div>
          </div>
          <div className="relative z-10">
            <div className="aspect-video rounded-2xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50 shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300">
              <div className="h-full w-full bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 grid place-items-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 animate-pulse" />
                <div className="relative rounded-xl border border-white/30 bg-white/80 backdrop-blur-lg p-8 shadow-xl transform hover:rotate-1 transition-all duration-300">
                  <div className="h-48 w-80 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-purple-200 opacity-50" />
                    <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
                      ▶ Watch Now
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full" />
                    <div className="h-4 w-4/5 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full" />
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-sm">⭐</span>
                        ))}
                      </div>
                      <span className="text-indigo-600 font-semibold text-sm">4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -left-8 rotate-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-2 border-white shadow-xl p-6 transform hover:-rotate-2 transition-all duration-300">
              <div className="text-base font-bold flex items-center gap-2">
                <span className="text-xl">🔒</span> Secure Streaming
              </div>
              <div className="text-sm opacity-90 mt-1">Encrypted, device‑limited playback</div>
            </div>
            <div className="absolute -top-4 -right-4 -rotate-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 shadow-lg transform hover:rotate-12 transition-all duration-300">
              <span className="text-2xl">🏆</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-r from-gray-50 to-indigo-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Categories</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Explore our most sought-after learning paths designed by industry experts</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Development', icon: '💻', gradient: 'from-blue-500 to-cyan-500', desc: 'Master coding skills' },
            { name: 'Design', icon: '🎨', gradient: 'from-pink-500 to-rose-500', desc: 'Create beautiful interfaces' },
            { name: 'Marketing', icon: '📢', gradient: 'from-purple-500 to-indigo-500', desc: 'Grow your audience' },
            { name: 'Business', icon: '📈', gradient: 'from-emerald-500 to-teal-500', desc: 'Build successful ventures' }
          ].map((category) => (
            <a key={category.name} href="/catalog" className="group relative rounded-2xl border border-white bg-white p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${category.gradient} mb-6 flex items-center justify-center text-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  {category.icon}
                </div>
                <div className="font-bold text-xl text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-300">{category.name}</div>
                <div className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{category.desc}</div>
                <div className="mt-4 inline-flex items-center text-indigo-600 font-medium group-hover:text-indigo-700 transition-colors duration-300">
                  <span>Explore courses</span>
                  <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400/10 rounded-full filter blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Why Choose Our LMS Platform?</h2>
            <p className="text-xl text-indigo-200 max-w-3xl mx-auto">Empowering learners and educators with cutting-edge tools and seamless experiences</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
              <div className="relative z-10">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-600 mb-6 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="font-bold text-xl text-white mb-4">For Instructors</div>
                <div className="text-indigo-200 leading-relaxed">Upload videos, PDFs, create interactive modules, and set flexible pricing with our intuitive creator tools.</div>
                <div className="mt-6 inline-flex items-center text-indigo-300 font-medium group-hover:text-white transition-colors duration-300">
                  <span>Learn more</span>
                  <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="group relative rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
              <div className="relative z-10">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 mb-6 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">👨‍🎓</span>
                </div>
                <div className="font-bold text-xl text-white mb-4">For Students</div>
                <div className="text-purple-200 leading-relaxed">Flexible payment options, progress tracking, and seamless learning experience across all your devices.</div>
                <div className="mt-6 inline-flex items-center text-purple-300 font-medium group-hover:text-white transition-colors duration-300">
                  <span>Start learning</span>
                  <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="group relative rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
              <div className="relative z-10">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-pink-400 to-pink-600 mb-6 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🔒</span>
                </div>
                <div className="font-bold text-xl text-white mb-4">Secure Access</div>
                <div className="text-pink-200 leading-relaxed">Advanced device management and encrypted streaming technology keep your content protected and secure.</div>
                <div className="mt-6 inline-flex items-center text-pink-300 font-medium group-hover:text-white transition-colors duration-300">
                  <span>Security details</span>
                  <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
