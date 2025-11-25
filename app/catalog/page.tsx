'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatPrice } from '@/lib/utils/helpers';

type Course = {
  _id: string;
  title: string;
  instructorName: string;
  price: number;
  badge?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  thumbnail?: string;
  rating: number;
  reviewsCount: number;
};

export default function CatalogPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState<string>('');
  const [category, setCategory] = useState<string>('All');
  const [level, setLevel] = useState<string>('All');

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const params = new URLSearchParams();
        if (category !== 'All') params.append('category', category);
        if (level !== 'All') params.append('level', level);
        if (query) params.append('search', query);

        const response = await fetch(`/api/courses?${params.toString()}`);
        if (response.ok) {
          const data = await response.json();
          setCourses(data.courses);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
        // Fallback to mock data if API fails
        setCourses([
          { _id: '1', title: 'TypeScript for Beginners', instructorName: 'Alex Morgan', price: 49, badge: 'Bestseller', level: 'Beginner', category: 'Development', rating: 4.8, reviewsCount: 124 },
          { _id: '2', title: 'UI/UX Design Foundations', instructorName: 'Riley Chen', price: 59, level: 'Beginner', category: 'Design', rating: 4.6, reviewsCount: 89 },
          { _id: '3', title: 'Advanced React Patterns', instructorName: 'Sam Rivera', price: 79, badge: 'New', level: 'Advanced', category: 'Development', rating: 4.9, reviewsCount: 67 },
          { _id: '4', title: 'Marketing Analytics', instructorName: 'Jordan Lee', price: 69, level: 'Intermediate', category: 'Marketing', rating: 4.7, reviewsCount: 152 },
          { _id: '5', title: 'Business Strategy 101', instructorName: 'Taylor Brooks', price: 39, level: 'Beginner', category: 'Business', rating: 4.5, reviewsCount: 203 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [query, category, level]);

  const getImageGradient = (index: number) => {
    const gradients = [
      'from-indigo-400 to-violet-500',
      'from-fuchsia-400 to-pink-500',
      'from-emerald-400 to-teal-500',
      'from-amber-400 to-orange-500',
      'from-sky-400 to-blue-500',
      'from-rose-400 to-red-500',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">Course Catalog</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover expertly crafted courses designed to accelerate your learning journey</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-12">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-3">🔍 Search Courses</label>
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by course name, instructor, or topic..."
                className="w-full rounded-xl border-2 border-gray-200 px-6 py-4 text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all duration-200 pl-12"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="lg:w-80">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">🎨 Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200"
                >
                  {[
                    { value: 'All', icon: '🌍', label: 'All Categories' },
                    { value: 'Development', icon: '💻', label: 'Development' },
                    { value: 'Design', icon: '🎨', label: 'Design' },
                    { value: 'Marketing', icon: '📢', label: 'Marketing' },
                    { value: 'Business', icon: '📈', label: 'Business' }
                  ].map((c) => (
                    <option key={c.value} value={c.value}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">🎯 Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-200"
                >
                  {[
                    { value: 'All', icon: '🌍', label: 'All Levels' },
                    { value: 'Beginner', icon: '🌱', label: 'Beginner' },
                    { value: 'Intermediate', icon: '🌿', label: 'Intermediate' },
                    { value: 'Advanced', icon: '🌲', label: 'Advanced' }
                  ].map((l) => (
                    <option key={l.value} value={l.value}>{l.icon} {l.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => { setQuery(''); setCategory('All'); setLevel('All'); }}
                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                🔄 Reset Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
              <div className="h-36 bg-neutral-200 animate-pulse" />
              <div className="p-4">
                <div className="h-4 bg-neutral-200 rounded animate-pulse mb-2" />
                <div className="h-3 bg-neutral-200 rounded animate-pulse mb-3 w-2/3" />
                <div className="flex justify-between">
                  <div className="h-3 bg-neutral-200 rounded animate-pulse w-16" />
                  <div className="h-3 bg-neutral-200 rounded animate-pulse w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((c, index) => (
            <a key={c._id} href={`/course/${c._id}`} className="group relative rounded-2xl bg-white overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className={`h-48 bg-gradient-to-br ${getImageGradient(index)} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  {c.badge && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold shadow-lg">
                      ✨ {c.badge}
                    </div>
                  )}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        c.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                        c.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {c.level === 'Beginner' && '🌱'}
                        {c.level === 'Intermediate' && '🌿'}
                        {c.level === 'Advanced' && '🌲'}
                        {' '}{c.level}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-3">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2 mb-2">{c.title}</h3>
                    <p className="text-gray-600 font-medium">👨‍🏫 {c.instructorName}</p>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(c.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-sm text-gray-600 ml-2 font-medium">{c.rating} ({c.reviewsCount} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-indigo-600">{formatPrice(c.price)}</div>
                    <div className="flex items-center text-gray-500 group-hover:text-indigo-600 transition-colors duration-300">
                      <span className="text-sm font-medium mr-1">Enroll now</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
