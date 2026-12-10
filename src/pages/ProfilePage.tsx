import React, { useState, useRef } from 'react';
import { User, Mail, Phone, Globe, Shield, Award, Edit3, Camera, Save, LogOut, Check, Sparkles, Upload } from 'lucide-react';
import { UserProfile } from '../types';
import { api } from '../services/api';

interface ProfilePageProps {
  user: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onLogout: () => void;
  showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onUpdateProfile,
  onLogout,
  showToast,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [country, setCountry] = useState(user.country);
  const [frequentFlyer, setFrequentFlyer] = useState(user.frequentFlyer || 'EK-894201948');
  const [passportExpiry, setPassportExpiry] = useState(user.passportExpiry || '2031-12-31');
  const [preferences, setPreferences] = useState<string[]>(user.preferences || ['Luxury Stays', 'Scenic & Nature']);
  const [loading, setLoading] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const availablePreferences = [
    'Luxury Stays',
    'Scenic & Nature',
    'Beach & Islands',
    'Adventure & Hiking',
    'Cultural & Historic',
    'Fine Dining & Wine',
    'Wellness & Spas',
    'City Nightlife'
  ];

  const togglePreference = (pref: string) => {
    if (preferences.includes(pref)) {
      setPreferences(preferences.filter((p) => p !== pref));
    } else {
      setPreferences([...preferences, pref]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await api.updateProfile({
        fullName,
        email,
        phone,
        country,
        frequentFlyer,
        passportExpiry,
        preferences
      });
      onUpdateProfile(updated);
      setIsEditing(false);
      showToast('Profile Updated', 'Your profile details have been saved successfully.', 'success');
    } catch (err: any) {
      showToast('Update Failed', err.message || 'Could not update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      const publicUrl = await api.uploadAvatar(file);
      const updated = await api.updateProfile({ avatarUrl: publicUrl });
      onUpdateProfile(updated);
      showToast('Avatar Uploaded', 'Your profile image has been updated.', 'success');
    } catch (err: any) {
      showToast('Upload Failed', err.message || 'Could not upload photo', 'error');
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleAvatarPresetChange = () => {
    const avatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    ];
    const nextAvatar = avatars[(avatars.indexOf(user.avatarUrl) + 1) % avatars.length];
    api.updateProfile({ avatarUrl: nextAvatar }).then((res) => {
      onUpdateProfile(res);
      showToast('Avatar Updated', 'Profile photo updated.', 'success');
    });
  };

  return (
    <div id="profile-page-root" className="bg-neutral-50/50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Header Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative group">
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-amber-400 shadow-md"
              />
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
              />
              <div className="absolute bottom-0 right-0 flex gap-1">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={avatarUploading}
                  className="p-2 rounded-full bg-amber-400 text-neutral-950 hover:bg-amber-500 transition-colors shadow-md"
                  title="Upload Photo to Supabase Storage"
                >
                  <Upload className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleAvatarPresetChange}
                  className="p-2 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-colors shadow-md"
                  title="Choose Avatar Preset"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-black text-neutral-900">{user.fullName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase">
                  Gold Tier
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-1">{user.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3 text-xs text-neutral-600">
                <span className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  <Shield className="w-3.5 h-3.5" /> Verified Traveler
                </span>
                <span className="flex items-center gap-1 bg-neutral-100 px-2.5 py-1 rounded-lg">
                  <Globe className="w-3.5 h-3.5 text-neutral-500" /> {user.country}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl border border-neutral-200 text-xs font-bold text-neutral-700 hover:bg-neutral-50"
              >
                Cancel
              </button>
            )}
            <button
              onClick={onLogout}
              className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Profile Details Form */}
        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
            <h2 className="text-base font-black text-neutral-900">Personal & Passport Credentials</h2>
            {isEditing && (
              <span className="text-xs text-amber-600 font-bold">Editing Mode Active</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Full Legal Name</label>
              <input
                type="text"
                disabled={!isEditing}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Email Address</label>
              <input
                type="email"
                disabled={!isEditing}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Phone Number</label>
              <input
                type="tel"
                disabled={!isEditing}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Country / Nationality</label>
              <input
                type="text"
                disabled={!isEditing}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Frequent Flyer Program No.</label>
              <input
                type="text"
                disabled={!isEditing}
                value={frequentFlyer}
                onChange={(e) => setFrequentFlyer(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">Passport Validity Expiry</label>
              <input
                type="date"
                disabled={!isEditing}
                value={passportExpiry}
                onChange={(e) => setPassportExpiry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 disabled:bg-neutral-50 text-sm font-medium text-neutral-900 outline-hidden focus:border-amber-400"
              />
            </div>
          </div>

          {/* Travel Preferences */}
          <div className="pt-4 border-t border-neutral-100 space-y-3">
            <div>
              <label className="block text-xs font-bold text-neutral-700">Travel & Stay Preferences</label>
              <p className="text-[11px] text-neutral-500">We prioritize flight timings and hotel collections tailored to these tags.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {availablePreferences.map((pref) => {
                const isSelected = preferences.includes(pref);
                return (
                  <button
                    key={pref}
                    type="button"
                    disabled={!isEditing}
                    onClick={() => togglePreference(pref)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-amber-400 text-neutral-950 shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </div>

          {isEditing && (
            <div className="pt-4 border-t border-neutral-100 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-xs transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
