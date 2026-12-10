import React, { useState, useRef } from 'react';
import { Globe, Shield, Edit3, Camera, Save, LogOut, Upload } from 'lucide-react';
import { UserProfile } from '../types';
import { api } from '../services/api';
import { SafeImage } from '../components/SafeImage';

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
    'City Nightlife',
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
        preferences,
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
      '/src/assets/images/hero_adventure_banner_1796909574192.jpg',
      '/src/assets/images/pkg_kerala_backwaters_1796909575165.jpg',
      '/src/assets/images/pkg_bali_terraces_1796909574184.jpg',
      '/src/assets/images/pkg_maldives_honeymoon_1796909591152.jpg',
    ];
    const nextAvatar = avatars[(avatars.indexOf(user.avatarUrl) + 1) % avatars.length];
    api.updateProfile({ avatarUrl: nextAvatar }).then((res) => {
      onUpdateProfile(res);
      showToast('Avatar Updated', 'Profile photo updated.', 'success');
    });
  };

  return (
    <div id="profile-page-root" className="bg-[#F1F3F6] min-h-screen py-6 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Profile Header Card */}
        <div className="bg-white p-6 rounded-md border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative group">
              <SafeImage
                src={user.avatarUrl}
                alt={user.fullName}
                fallbackKey="heroAdventure"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-[#2874F0] shadow-md"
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
                  className="p-2 rounded-full bg-[#FFE500] text-slate-900 hover:bg-[#f5dc00] transition-colors shadow-md cursor-pointer"
                  title="Upload Photo"
                >
                  <Upload className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleAvatarPresetChange}
                  className="p-2 rounded-full bg-[#2874F0] text-white hover:bg-[#1f62d6] transition-colors shadow-md cursor-pointer"
                  title="Switch Avatar"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900">{user.fullName}</h1>
                <span className="px-2.5 py-0.5 rounded-sm bg-[#FFE500] text-slate-900 text-[10px] font-extrabold uppercase">
                  Plus Member
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{user.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3 text-xs text-slate-600">
                <span className="flex items-center gap-1 font-bold text-[#388E3C] bg-emerald-50 px-2.5 py-1 rounded-sm">
                  <Shield className="w-3.5 h-3.5" /> Verified Traveler
                </span>
                <span className="flex items-center gap-1 bg-[#F1F3F6] px-2.5 py-1 rounded-sm font-medium">
                  <Globe className="w-3.5 h-3.5 text-[#2874F0]" /> {user.country}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 rounded-sm bg-[#2874F0] hover:bg-[#1f62d6] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-sm border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              onClick={onLogout}
              className="p-2 rounded-sm border border-red-200 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Profile Details Form */}
        <form onSubmit={handleSave} className="bg-white p-6 rounded-md border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">Personal & Passport Credentials</h2>
            {isEditing && (
              <span className="text-xs text-[#2874F0] font-bold">Editing Mode Active</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Legal Name</label>
              <input
                type="text"
                disabled={!isEditing}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                disabled={!isEditing}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="tel"
                disabled={!isEditing}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Country / Nationality</label>
              <input
                type="text"
                disabled={!isEditing}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Frequent Flyer Program No.</label>
              <input
                type="text"
                disabled={!isEditing}
                value={frequentFlyer}
                onChange={(e) => setFrequentFlyer(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0] font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Passport Validity Expiry</label>
              <input
                type="date"
                disabled={!isEditing}
                value={passportExpiry}
                onChange={(e) => setPassportExpiry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-slate-200 disabled:bg-[#F1F3F6] text-sm font-medium text-slate-900 outline-hidden focus:border-[#2874F0]"
              />
            </div>
          </div>

          {/* Travel Preferences */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">Travel & Stay Preferences</label>
              <p className="text-[11px] text-slate-500">We prioritize holiday packages, flights, and hotel collections tailored to these tags.</p>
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
                    className={`px-3.5 py-1.5 rounded-sm text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#2874F0] text-white shadow-xs'
                        : 'bg-[#F1F3F6] text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </div>

          {isEditing && (
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded-sm bg-[#FFE500] hover:bg-[#f5dc00] text-slate-900 font-extrabold text-xs transition-all shadow-sm active:scale-98 flex items-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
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
