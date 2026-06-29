'use client';

import { useState } from 'react';
import { ProfileFormData } from '@/types';

interface Props {
  initial?: Partial<ProfileFormData>;
  onSubmit: (data: ProfileFormData) => Promise<void>;
}

const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist', 'Other'];
const MARITAL_STATUS = [
  { value: 'never_married', label: 'Never Married' },
  { value: 'divorced', label: 'Divorced' },
  { value: 'widowed', label: 'Widowed' },
];

export default function ProfileForm({ initial, onSubmit }: Props) {
  const [form, setForm] = useState<ProfileFormData>({
    firstName: initial?.firstName || '',
    lastName: initial?.lastName || '',
    dateOfBirth: initial?.dateOfBirth ? initial.dateOfBirth.split('T')[0] : '',
    gender: initial?.gender || 'male',
    religion: initial?.religion || '',
    caste: initial?.caste || '',
    motherTongue: initial?.motherTongue || '',
    heightCm: initial?.heightCm || 160,
    maritalStatus: initial?.maritalStatus || 'never_married',
    city: initial?.city || '',
    state: initial?.state || '',
    country: initial?.country || 'India',
    education: initial?.education || '',
    profession: initial?.profession || '',
    annualIncome: initial?.annualIncome || '',
    about: initial?.about || '',
    photo: initial?.photo || '',
    preferences: initial?.preferences || { ageMin: 21, ageMax: 40, religions: [] },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (field: keyof ProfileFormData, value: unknown) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit(form);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const field = (label: string, children: React.ReactNode) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
    </div>
  );

  const input = (f: keyof ProfileFormData, type = 'text', extra?: object) => (
    <input type={type} value={String(form[f])}
      onChange={(e) => set(f, type === 'number' ? Number(e.target.value) : e.target.value)}
      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
      {...extra} />
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field('First Name', input('firstName'))}
        {field('Last Name', input('lastName'))}
        {field('Date of Birth', input('dateOfBirth', 'date'))}
        {field('Gender',
          <select value={form.gender} onChange={(e) => set('gender', e.target.value as 'male' | 'female')}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        )}
        {field('Religion',
          <select value={form.religion} onChange={(e) => set('religion', e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
            <option value="">Select religion</option>
            {RELIGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        )}
        {field('Marital Status',
          <select value={form.maritalStatus} onChange={(e) => set('maritalStatus', e.target.value as ProfileFormData['maritalStatus'])}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
            {MARITAL_STATUS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        )}
        {field('Caste / Community', input('caste'))}
        {field('Mother Tongue', input('motherTongue'))}
        {field('Height (cm)', input('heightCm', 'number', { min: 100, max: 250 }))}
        {field('City', input('city'))}
        {field('State', input('state'))}
        {field('Country', input('country'))}
        {field('Education', input('education'))}
        {field('Profession', input('profession'))}
        {field('Annual Income', input('annualIncome'))}
        {field('Photo URL', input('photo', 'url'))}
      </div>

      {field('About Me',
        <textarea value={form.about} onChange={(e) => set('about', e.target.value)} rows={4}
          placeholder="Tell potential matches about yourself..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
      )}

      <div className="bg-rose-50 rounded-lg p-4 space-y-3">
        <h3 className="text-sm font-semibold text-rose-700">Partner Preferences</h3>
        <div className="grid grid-cols-2 gap-4">
          {field('Min Age', <input type="number" value={form.preferences.ageMin}
            onChange={(e) => set('preferences', { ...form.preferences, ageMin: Number(e.target.value) })}
            min={18} max={80}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
          )}
          {field('Max Age', <input type="number" value={form.preferences.ageMax}
            onChange={(e) => set('preferences', { ...form.preferences, ageMax: Number(e.target.value) })}
            min={18} max={80}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
          )}
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="w-full rounded-lg bg-rose-600 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50">
        {loading ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
}
