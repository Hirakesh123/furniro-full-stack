import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { User, Mail, Phone, MapPin, Edit2, Save } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import Breadcrumb from '../components/Breadcrumb';

const ProfilePage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userInfo) return;
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('/api/users/profile', config);
        setProfile(data);
        setFormData({ name: data.name, email: data.email, phone: data.phone || '' });
      } catch (error) {
        toast.error('Failed to load profile');
      }
    };
    fetchProfile();
  }, [userInfo]);

  const handleUpdate = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.put('/api/users/profile', formData, config);
      toast.success('Profile updated');
      setEditMode(false);
    } catch (error) {
      toast.error('Update failed');
    }
  };

  if (!userInfo) {
    return <div className="container-custom py-20 text-center">Please login to view profile</div>;
  }

  if (!profile) return <div className="container-custom py-20 text-center">Loading...</div>;

  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400" alt="Profile" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Profile' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="bg-white shadow-lg rounded-lg p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {profile.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{profile.name}</h2>
                  <p className="text-gray-dark">{profile.email}</p>
                </div>
              </div>
              <button
                onClick={() => editMode ? handleUpdate() : setEditMode(true)}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-light"
              >
                {editMode ? <><Save size={18} /> Save</> : <><Edit2 size={18} /> Edit</>}
              </button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gray-light rounded-lg">
                <User className="text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray">Full Name</p>
                  {editMode ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full border rounded px-3 py-1 mt-1"
                    />
                  ) : (
                    <p className="font-medium">{profile.name}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-light rounded-lg">
                <Mail className="text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray">Email</p>
                  {editMode ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full border rounded px-3 py-1 mt-1"
                    />
                  ) : (
                    <p className="font-medium">{profile.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-light rounded-lg">
                <Phone className="text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray">Phone</p>
                  {editMode ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full border rounded px-3 py-1 mt-1"
                    />
                  ) : (
                    <p className="font-medium">{profile.phone || 'Not added'}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-light rounded-lg">
                <MapPin className="text-primary" />
                <div className="flex-1">
                  <p className="text-sm text-gray">Addresses</p>
                  <p className="font-medium">{profile.addresses?.length || 0} saved addresses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;