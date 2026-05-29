import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Avatar,
  TextField,
  Button,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiHome, FiEdit3, FiFileText, FiLogOut } from 'react-icons/fi';
import { BASE_URL } from '../api';
import { BRAND } from '../constants/brand';
import { logoutUser } from '../redux/userSlice';
import { clearProfile } from '../redux/profileSlice';
import { clearEducation } from '../redux/educationSlice';
import { clearProjects } from '../redux/projectSlice';
import { clearExperience } from '../redux/experienceSlice';
import { clearExtraDetails } from '../redux/extraDetailsSlice';

const sidebarLinks = [
  { text: 'Dashboard', path: '/dashboard', icon: FiHome },
  { text: 'Edit Resume', path: '/profile', icon: FiEdit3 },
  { text: 'Templates', path: '/templates', icon: FiFileText },
];

export default function UserProfile() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.put(`${BASE_URL}/user/update/${currentUser._id}`, formData, {
        headers: { authorization: currentUser.token },
      });
      toast.success('Profile updated successfully!');
      setFormData((prev) => ({ ...prev, password: '' }));
    } catch (error) {
      console.error(error);
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const getUser = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/get-user/${currentUser._id}`, {
        headers: { authorization: currentUser.token },
      });
      setFormData((prev) => ({
        ...prev,
        username: response.data.username,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(clearProfile());
    dispatch(clearEducation());
    dispatch(clearProjects());
    dispatch(clearExperience());
    dispatch(clearExtraDetails());
    toast.success('Logged out');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 px-4 py-8">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-4">
        <aside className="glass hidden rounded-2xl p-4 lg:block">
          <p className="mb-4 px-2 text-xs font-semibold uppercase text-slate-400">Account</p>
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                <link.icon /> {link.text}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <FiLogOut /> Logout
            </button>
          </nav>
        </aside>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8 lg:col-span-3"
        >
          <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">
            <Avatar
              src={currentUser?.avatar}
              alt=""
              sx={{ width: 96, height: 96, mb: { xs: 2, sm: 0 }, mr: { sm: 3 } }}
            />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Hello, {formData.username || 'there'}
              </h1>
              <p className="text-slate-600">{BRAND.name} account settings</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 max-w-md space-y-4">
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              disabled
            />
            <TextField
              fullWidth
              label="New password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.5,
                borderRadius: 2,
                background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
                '&:hover': { background: 'linear-gradient(90deg, #4338ca, #6d28d9)' },
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Update profile'}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
