import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await profileAPI.get();
        setProfile(response.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <Loading className="py-20" />;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div className="border-b border-paper-300 pb-6">
        <h1 className="font-display text-3xl font-bold text-ink-900 tracking-tight">Profile</h1>
        <p className="text-ink-500 mt-1 text-base">Your account information</p>
      </div>

      <Card className="p-6 sm:p-8">
        <div className="space-y-8">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-paper-200 border border-paper-300 rounded-xl flex items-center justify-center shrink-0">
              <span className="text-ink-900 font-display text-2xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-bold text-ink-900 truncate">
                {user?.name}
              </h2>
              <p className="text-ink-500 truncate">{user?.email}</p>
            </div>
          </div>

          <div className="border-t border-paper-300 pt-6">
            <h3 className="font-display text-lg font-semibold text-ink-900 mb-5">
              Account details
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-ink-500">Name</p>
                <p className="font-medium text-ink-900 mt-1">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-ink-500">Email</p>
                <p className="font-medium text-ink-900 mt-1">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-ink-500">Member since</p>
                <p className="font-medium text-ink-900 mt-1 tabular-nums">
                  {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-ink-500">User ID</p>
                <p className="font-medium text-ink-900 text-sm tabular-nums mt-1 break-all">
                  {profile?._id || user?._id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
