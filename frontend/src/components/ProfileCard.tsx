import Link from 'next/link';
import { Profile } from '@/types';

interface Props {
  profile: Profile;
  onSendInterest?: (id: string) => void;
  interestSent?: boolean;
}

export default function ProfileCard({ profile, onSendInterest, interestSent }: Props) {
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <div className="bg-rose-50 h-28 flex items-center justify-center">
        {profile.photo ? (
          <img src={profile.photo} alt="profile" className="h-28 w-full object-cover" />
        ) : (
          <span className="text-4xl font-bold text-rose-400">{initials}</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{profile.firstName} {profile.lastName}</h3>
        <p className="text-sm text-gray-500">{profile.age} yrs • {profile.religion} • {profile.city || profile.country}</p>
        <p className="mt-1 text-sm text-gray-500">{profile.profession || 'Profession not specified'}</p>
        {profile.about && (
          <p className="mt-2 text-xs text-gray-400 line-clamp-2">{profile.about}</p>
        )}
        <div className="mt-4 flex gap-2">
          <Link href={`/profile/${profile._id}`}
            className="flex-1 text-center rounded-md border border-rose-200 px-3 py-1.5 text-sm text-rose-600 hover:bg-rose-50">
            View Profile
          </Link>
          {onSendInterest && (
            <button
              onClick={() => onSendInterest(String(typeof profile.user === 'string' ? profile.user : profile.user))}
              disabled={interestSent}
              className="flex-1 rounded-md bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed">
              {interestSent ? 'Sent' : 'Send Interest'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
