'use client';

export default function StudentHome() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">Student Dashboard</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Continue your learning journey and track your amazing progress</p>
      </div>

      <section className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-white to-indigo-50/50 rounded-2xl border border-indigo-100 shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">▶️</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Continue Watching</h2>
                  <p className="text-gray-600">Pick up where you left off</p>
                </div>
              </div>
              <a className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition-colors duration-200 font-medium" href="/catalog">
                📚 Browse all
              </a>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: 'TypeScript Fundamentals', progress: 45, color: 'from-blue-400 to-cyan-500' },
                { title: 'React Advanced Patterns', progress: 60, color: 'from-purple-400 to-pink-500' },
                { title: 'UI/UX Design Principles', progress: 75, color: 'from-emerald-400 to-teal-500' },
                { title: 'Node.js Backend Development', progress: 30, color: 'from-amber-400 to-orange-500' }
              ].map((course, i) => (
                <a key={i} href="/player/1" className="group relative rounded-2xl border border-white bg-white p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className={`h-32 rounded-xl bg-gradient-to-br ${course.color} mb-4 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-white font-medium text-sm">{course.progress}% complete</div>
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300 mb-3">{course.title}</div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500" 
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{course.progress}% complete</span>
                      <span className="text-indigo-600 font-medium group-hover:text-purple-600 transition-colors duration-300">
                        Continue →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-2xl border border-purple-100 shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">✨</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Recommended Courses</h2>
                <p className="text-gray-600">Personalized just for you</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Advanced JavaScript', instructor: 'Sarah Chen', color: 'from-emerald-400 to-teal-500', rating: 4.9 },
                { title: 'Python for Data Science', instructor: 'Mike Johnson', color: 'from-blue-400 to-indigo-500', rating: 4.8 },
                { title: 'Mobile App Development', instructor: 'Alex Rivera', color: 'from-pink-400 to-red-500', rating: 4.7 },
                { title: 'Cloud Computing Basics', instructor: 'Emma Wilson', color: 'from-purple-400 to-violet-500', rating: 4.9 },
                { title: 'Digital Marketing Strategy', instructor: 'David Kim', color: 'from-yellow-400 to-orange-500', rating: 4.6 },
                { title: 'Cybersecurity Fundamentals', instructor: 'Lisa Zhang', color: 'from-gray-400 to-slate-500', rating: 4.8 }
              ].map((course, i) => (
                <a key={i} href="/course/1" className="group relative rounded-2xl border border-white bg-white p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className={`h-28 rounded-xl bg-gradient-to-br ${course.color} mb-4 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-2 right-2 px-2 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white font-medium">
                      ⭐ {course.rating}
                    </div>
                  </div>
                  <div className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 mb-1 text-sm">{course.title}</div>
                  <div className="text-xs text-gray-600 mb-3">👨‍🏫 {course.instructor}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-purple-600 font-medium">Recommended</span>
                    <span className="text-purple-600 group-hover:text-pink-600 transition-colors duration-300">
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-2xl border border-indigo-100 shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white text-lg">📚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">My Courses</h3>
            </div>
            <div className="space-y-4">
              {[
                { title: 'TypeScript for Beginners', progress: 85, icon: '💻' },
                { title: 'UI/UX Design Foundations', progress: 65, icon: '🎨' },
                { title: 'Advanced React Patterns', progress: 45, icon: '⚙️' }
              ].map((course, i) => (
                <a key={i} className="block group p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200" href={`/course/${i + 1}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{course.icon}</span>
                      <span className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">{course.title}</span>
                    </div>
                    <span className="text-xs text-indigo-600 font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-300" style={{ width: `${course.progress}%` }} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-emerald-50/30 rounded-2xl border border-emerald-100 shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white text-lg">💳</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Purchase History</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100">
                <div>
                  <div className="font-medium text-gray-900">React Pro Course</div>
                  <div className="text-sm text-gray-600">Advanced React Development</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-emerald-600">$79</div>
                  <div className="text-xs text-emerald-600 font-medium">✓ Paid</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100">
                <div>
                  <div className="font-medium text-gray-900">TypeScript Basics</div>
                  <div className="text-sm text-gray-600">Fundamentals of TypeScript</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-400 line-through">$49</div>
                  <div className="text-xs text-orange-600 font-medium">↻ Refunded</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50/30 rounded-2xl border border-purple-100 shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white text-lg">🏆</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Achievements</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                <div className="text-2xl mb-1">🎖️</div>
                <div className="text-xs font-medium text-gray-600">Fast Learner</div>
              </div>
              <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                <div className="text-2xl mb-1">🔥</div>
                <div className="text-xs font-medium text-gray-600">5 Day Streak</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
