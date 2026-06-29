'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { profileApi } from '@/lib/api';
import { Profile, ProfileFormData } from '@/types';
import ProfileForm from '@/components/ProfileForm';

export default function EditProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    profileApi.getMe()
      .then((res) => setProfile(res.data))
      .catch(() => router.push('/profile/create'))
      .finally(() => setLoading(false));
  }, [router]);

  const handleSubmit = async (data: ProfileFormData) => {
    await profileApi.update(data);
    router.push('/dashboard');
  };

  if (loading) return <p className="text-center text-gray-500 py-16">Loading...</p>;
  if (!profile) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Your Profile</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <ProfileForm initial={profile} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
