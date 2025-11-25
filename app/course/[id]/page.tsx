'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { formatPrice } from '@/lib/utils/helpers';

interface Course {
  _id: string;
  title: string;
  description: string;
  instructorName: string;
  price: number;
  originalPrice?: number;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  reviewsCount: number;
  duration: number;
  badge?: string;
}

export default function CourseDetailPage() {
  const params = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'about' | 'content' | 'reviews'>('about');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`/api/courses/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setCourse(data.course);
        } else {
          setError('Course not found');
        }
      } catch (error) {
        console.error('Error fetching course:', error);
        // Fallback to mock data
        setCourse({
          _id: params.id as string,
          title: 'Advanced React Patterns',
          description: 'Master advanced composition techniques, render props, and state machines in React. This comprehensive course will take your React skills to the next level.',
          instructorName: 'Alex Morgan',
          price: 79,
          originalPrice: 99,
          category: 'Development',
          level: 'Advanced',
          rating: 4.8,
          reviewsCount: 1240,
          duration: 720, // 12 hours
          badge: 'Bestseller',
        });
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchCourse();
    }
  }, [params.id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !course) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold text-red-600">Course Not Found</h1>
        <p className="mt-4 text-gray-600">The course you're looking for doesn't exist.</p>
        <a
          href="/catalog"
          className="mt-6 inline-block px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Back to Catalog
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
        <div className="h-56 bg-gradient-to-br from-indigo-500/40 to-violet-500/30" />
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              {course.badge && (
                <span className="inline-block px-2 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full border border-amber-200 mb-2">
                  {course.badge}
                </span>
              )}
              <h1 className="text-2xl font-bold">{course.title}</h1>
              <div className="text-sm text-neutral-600">
                By {course.instructorName} • {course.rating} ★ ({course.reviewsCount.toLocaleString()})
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-semibold">{formatPrice(course.price)}</div>
              {course.originalPrice && course.originalPrice > course.price && (
                <div className="text-xs text-neutral-500 line-through">{formatPrice(course.originalPrice)}</div>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            {(['about','content','reviews'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 py-1.5 rounded-md border text-sm capitalize ${
                  tab === t ? 'bg-neutral-900 text-white border-neutral-900' : 'border-neutral-300 hover:bg-neutral-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === 'about' && (
            <div className="mt-4 text-sm text-neutral-700">
              {course.description}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-medium mb-1">Course Details</div>
                  <ul className="space-y-1 text-neutral-600">
                    <li>Duration: {Math.floor(course.duration / 60)}h {course.duration % 60}m</li>
                    <li>Level: {course.level}</li>
                    <li>Category: {course.category}</li>
                  </ul>
                </div>
                <div>
                  <div className="font-medium mb-1">Included Materials</div>
                  <ul className="list-disc pl-5 text-neutral-700">
                    <li>{Math.floor(course.duration / 60)}+ hours videos</li>
                    <li>Downloadable PDFs</li>
                    <li>Module quizzes</li>
                    <li>Certificate of completion</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {tab === 'content' && (
            <div className="mt-4">
              <div className="font-medium mb-2">Modules</div>
              <ul className="space-y-2">
                {['Patterns 101','Render Props','Compound Components','State Machines'].map((m, i) => (
                  <li key={m} className="rounded-md border border-neutral-200 p-3 flex items-center justify-between">
                    <div className="text-sm">{i+1}. {m}</div>
                    <a href="/player/1" className="text-sm text-indigo-600 hover:underline">Preview</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="mt-4 text-sm text-neutral-700">
              ★★★★★ “Fantastic explanations.” – Jamie
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="/checkout/1" className="inline-flex items-center justify-center rounded-md bg-indigo-600 text-white px-5 py-3 text-sm font-medium hover:bg-indigo-500">
              Buy Now
            </a>
            <button className="inline-flex items-center justify-center rounded-md border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-neutral-50">
              Apply Coupon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
