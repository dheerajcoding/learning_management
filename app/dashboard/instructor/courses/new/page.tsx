'use client';

import { useState } from 'react';

type PricingType = 'one-time' | 'subscription';

export default function NewCoursePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [pricingType, setPricingType] = useState<PricingType>('one-time');
  const [price, setPrice] = useState('');
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [modules, setModules] = useState([{ title: '', lessons: [{ title: '', type: 'video', file: null }] }]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!title) newErrors.title = 'Course title is required';
    if (!description) newErrors.description = 'Description is required';
    if (!category) newErrors.category = 'Category is required';
    if (!level) newErrors.level = 'Level is required';
    if (!price || Number(price) <= 0) newErrors.price = 'Valid price is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    // TODO: handle course creation
  };

  const addModule = () => {
    setModules([...modules, { title: '', lessons: [{ title: '', type: 'video', file: null }] }]);
  };

  const addLesson = (moduleIndex: number) => {
    const updated = [...modules];
    updated[moduleIndex].lessons.push({ title: '', type: 'video', file: null });
    setModules(updated);
  };

  const updateModule = (moduleIndex: number, field: string, value: string) => {
    const updated = [...modules];
    updated[moduleIndex] = { ...updated[moduleIndex], [field]: value };
    setModules(updated);
  };

  const updateLesson = (moduleIndex: number, lessonIndex: number, field: string, value: string | File) => {
    const updated = [...modules];
    updated[moduleIndex].lessons[lessonIndex] = { ...updated[moduleIndex].lessons[lessonIndex], [field]: value };
    setModules(updated);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create New Course</h1>
        <p className="text-neutral-600">Fill in the details and upload your course content.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <section className="rounded-lg border border-neutral-200 bg-white p-6 space-y-4">
          <h2 className="font-semibold">Basic Information</h2>
          <div>
            <label className="block text-sm font-medium mb-1">Course Title</label>
            <input
              className={`w-full rounded-md border px-3 py-2 text-sm ${errors.title ? 'border-red-500' : 'border-neutral-300'}`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Advanced React Patterns"
            />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className={`w-full rounded-md border px-3 py-2 text-sm ${errors.description ? 'border-red-500' : 'border-neutral-300'}`}
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a short description of the course..."
            />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                className={`w-full rounded-md border px-3 py-2 text-sm ${errors.category ? 'border-red-500' : 'border-neutral-300'}`}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select category</option>
                <option>Development</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Business</option>
              </select>
              {errors.category && <p className="mt-1 text-xs text-red-600">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Level</label>
              <select
                className={`w-full rounded-md border px-3 py-2 text-sm ${errors.level ? 'border-red-500' : 'border-neutral-300'}`}
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="">Select level</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              {errors.level && <p className="mt-1 text-xs text-red-600">{errors.level}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Course Thumbnail</label>
            <input
              type="file"
              accept="image/*"
              className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
              onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
            />
          </div>
        </section>

        {/* Pricing */}
        <section className="rounded-lg border border-neutral-200 bg-white p-6 space-y-4">
          <h2 className="font-semibold">Pricing</h2>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="pricingType"
                checked={pricingType === 'one-time'}
                onChange={() => setPricingType('one-time')}
              />
              One-time
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="pricingType"
                checked={pricingType === 'subscription'}
                onChange={() => setPricingType('subscription')}
              />
              Subscription
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Price ({pricingType === 'one-time' ? 'USD' : 'USD/month'})
            </label>
            <input
              type="number"
              className={`w-full rounded-md border px-3 py-2 text-sm ${errors.price ? 'border-red-500' : 'border-neutral-300'}`}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="49"
            />
            {errors.price && <p className="mt-1 text-xs text-red-600">{errors.price}</p>}
          </div>
        </section>

        {/* Modules & Lessons */}
        <section className="rounded-lg border border-neutral-200 bg-white p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Course Content</h2>
            <button
              type="button"
              onClick={addModule}
              className="rounded-md border border-neutral-300 px-3 py-1 text-sm hover:bg-neutral-50"
            >
              + Add Module
            </button>
          </div>
          {modules.map((mod, mi) => (
            <div key={mi} className="border border-neutral-200 rounded-md p-4 space-y-3">
              <input
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
                placeholder="Module title"
                value={mod.title}
                onChange={(e) => updateModule(mi, 'title', e.target.value)}
              />
              {mod.lessons.map((lesson, li) => (
                <div key={li} className="grid sm:grid-cols-3 gap-2">
                  <input
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                    placeholder="Lesson title"
                    value={lesson.title}
                    onChange={(e) => updateLesson(mi, li, 'title', e.target.value)}
                  />
                  <select
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                    value={lesson.type}
                    onChange={(e) => updateLesson(mi, li, 'type', e.target.value)}
                  >
                    <option value="video">Video</option>
                    <option value="pdf">PDF</option>
                    <option value="quiz">Quiz</option>
                  </select>
                  <input
                    type="file"
                    accept={lesson.type === 'video' ? 'video/*' : lesson.type === 'pdf' ? '.pdf' : ''}
                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm"
                    onChange={(e) => updateLesson(mi, li, 'file', e.target.files?.[0] || null)}
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => addLesson(mi)}
                className="rounded-md border border-neutral-300 px-3 py-1 text-sm hover:bg-neutral-50"
              >
                + Add Lesson
              </button>
            </div>
          ))}
        </section>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className="rounded-md border border-neutral-300 px-5 py-2 text-sm hover:bg-neutral-50"
          >
            Save Draft
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-indigo-600 text-white px-5 py-2 text-sm hover:bg-indigo-500 disabled:opacity-50"
          >
            {isSubmitting ? 'Publishing...' : 'Publish Course'}
          </button>
        </div>
      </form>
    </div>
  );
}
