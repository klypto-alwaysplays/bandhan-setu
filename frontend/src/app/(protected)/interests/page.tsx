'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { interestApi } from '@/lib/api';
import { Interest } from '@/types';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function InterestsPage() {
  const [data, setData] = useState<{ sent: Interest[]; received: Interest[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchInterests = async () => {
    setLoading(true);
    try {
      const res = await interestApi.getMine();
      setData(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInterests(); }, []);

  const handleRespond = async (id: string, status: 'accepted' | 'rejected') => {
    await interestApi.respond(id, status);
    fetchInterests();
  };

  if (loading) return <p className="text-center text-gray-500 py-16">Loading...</p>;

  const ProfileInfo = ({ profile }: { profile: Interest['senderProfile'] | Interest['receiverProfile'] }) => {
    if (!profile) return <p className="text-sm text-gray-400">Profile not available</p>;
    return (
      <div>
        <p className="font-semibold text-gray-900">{profile.firstName} {profile.lastName}</p>
        <p className="text-sm text-gray-500">{profile.age} yrs • {profile.religion} • {profile.city}</p>
        <Link href={`/profile/${profile._id}`} className="text-xs text-rose-600 hover:underline">View Profile →</Link>
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">My Interests</h1>

      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Received ({data?.received.length ?? 0})</h2>
        {data?.received.length === 0 ? (
          <p className="text-sm text-gray-400">No interests received yet.</p>
        ) : (
          <div className="space-y-3">
            {data?.received.map((i) => (
              <div key={i._id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-4">
                <ProfileInfo profile={i.senderProfile} />
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[i.status]}`}>
                    {i.status}
                  </span>
                  {i.status === 'pending' && (
                    <>
                      <button onClick={() => handleRespond(i._id, 'accepted')}
                        className="rounded-lg bg-green-600 px-3 py-1.5 text-xs text-white hover:bg-green-700">Accept</button>
                      <button onClick={() => handleRespond(i._id, 'rejected')}
                        className="rounded-lg bg-red-100 px-3 py-1.5 text-xs text-red-700 hover:bg-red-200">Decline</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Sent ({data?.sent.length ?? 0})</h2>
        {data?.sent.length === 0 ? (
          <p className="text-sm text-gray-400">You haven&apos;t sent any interests yet.</p>
        ) : (
          <div className="space-y-3">
            {data?.sent.map((i) => (
              <div key={i._id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-4">
                <ProfileInfo profile={i.receiverProfile} />
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[i.status]}`}>
                  {i.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
