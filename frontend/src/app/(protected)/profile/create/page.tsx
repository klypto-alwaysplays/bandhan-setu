'use client';

import { useRouter } from 'next/navigation';
import { profileApi } from '@/lib/api';
import { ProfileFormData } from '@/types';
import ProfileForm from '@/components/ProfileForm';

export default function CreateProfilePage() {
  const router = useRouter();

  const handleSubmit = async (data: ProfileFormData) => {
    await profileApi.create(data);
    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create Your Profile</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <ProfileForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
