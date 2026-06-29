'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { profileApi, interestApi } from '@/lib/api';
import { Profile } from '@/types';

export default function ViewProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [interestSent, setInterestSent] = useState(false);
  const router = useRouter();

  useEffect(() => {
    profileApi.getById(id)
      .then((res) => setProfile(res.data))
      .catch(() => router.push('/dashboard'))
      .finally(() => setLoading(false));
  }, [id, router]);

  const handleSendInterest = async () => {
    if (!profile) return;
    const userId = typeof profile.user === 'string' ? profile.user : (profile.user as unknown as { _id: string })._id;
    try {
      await interestApi.send(userId);
      setInterestSent(true);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to send interest');
    }
  };

  if (loading) return <p className="text-center text-gray-500 py-16">Loading...</p>;
  if (!profile) return null;

  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.back()} className="mb-4 text-sm text-rose-600 hover:underline">← Back</button>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-rose-50 h-48 flex items-center justify-center">
          {profile.photo
            ? <img src={profile.photo} alt="profile" className="h-48 w-full object-cover" />
            : <span className="text-6xl font-bold text-rose-300">{initials}</span>
          }
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{profile.firstName} {profile.lastName}</h1>
              <p className="text-gray-500">{profile.age} years • {profile.religion} • {profile.city}, {profile.country}</p>
            </div>
            <button onClick={handleSendInterest} disabled={interestSent}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50">
              {interestSent ? 'Interest Sent' : 'Send Interest'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Gender', profile.gender],
              ['Marital Status', profile.maritalStatus?.replace('_', ' ')],
              ['Mother Tongue', profile.motherTongue],
              ['Height', profile.heightCm ? `${profile.heightCm} cm` : '—'],
              ['Education', profile.education],
              ['Profession', profile.profession],
              ['Annual Income', profile.annualIncome],
              ['Caste', profile.caste],
              ['State', profile.state],
              ['Country', profile.country],
            ].map(([label, value]) => value ? (
              <div key={label} className="bg-gray-50 rounded-lg px-3 py-2">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="font-medium text-gray-700 capitalize">{value}</p>
              </div>
            ) : null)}
          </div>

          {profile.about && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">About</h3>
              <p className="text-sm text-gray-600">{profile.about}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
