'use client';

import { useEffect, useState } from 'react';
import { profileApi, interestApi } from '@/lib/api';
import { Profile } from '@/types';
import ProfileCard from '@/components/ProfileCard';

export default function DashboardPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sentIds, setSentIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState({ gender: '', religion: '', city: '' });

  const fetchProfiles = async () => {
    setLoading(true);
    setError('');
    try {
      const params: Record<string, string> = {};
      if (filters.gender) params.gender = filters.gender;
      if (filters.religion) params.religion = filters.religion;
      if (filters.city) params.city = filters.city;
      const res = await profileApi.browse(params);
      setProfiles(res.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load profiles');
    } finally {
      setLoading(false);
    }
  };

  const fetchSentInterests = async () => {
    try {
      const res = await interestApi.getMine();
      const ids = new Set(res.data.sent.map((i) => String(i.receiver)));
      setSentIds(ids);
    } catch {}
  };

  useEffect(() => { fetchProfiles(); fetchSentInterests(); }, []);

  const handleSendInterest = async (receiverId: string) => {
    try {
      await interestApi.send(receiverId);
      setSentIds((prev) => new Set([...prev, receiverId]));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to send interest');
    }
  };

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProfiles();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Browse Profiles</h1>

      <form onSubmit={handleFilter} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-wrap gap-3">
        <select value={filters.gender} onChange={(e) => setFilters((f) => ({ ...f, gender: e.target.value }))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
          <option value="">Any Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input placeholder="Religion" value={filters.religion}
          onChange={(e) => setFilters((f) => ({ ...f, religion: e.target.value }))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
        <input placeholder="City" value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
        <button type="submit" className="rounded-lg bg-rose-600 px-4 py-2 text-sm text-white hover:bg-rose-700">
          Search
        </button>
        <button type="button" onClick={() => { setFilters({ gender: '', religion: '', city: '' }); setTimeout(fetchProfiles, 0); }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
          Clear
        </button>
      </form>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-center text-gray-500 py-16">Loading profiles...</p>
      ) : profiles.length === 0 ? (
        <p className="text-center text-gray-500 py-16">No profiles found. Try adjusting your filters.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => {
            const userId = typeof p.user === 'string' ? p.user : (p.user as { id?: string; _id?: string }).id || '';
            return (
              <ProfileCard
                key={p._id}
                profile={p}
                onSendInterest={handleSendInterest}
                interestSent={sentIds.has(userId)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
