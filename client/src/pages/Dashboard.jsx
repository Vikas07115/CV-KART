import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import {
  FiPlus,
  FiEdit3,
  FiDownload,
  FiTrendingUp,
  FiClock,
  FiZap,
  FiFileText,
} from 'react-icons/fi';
import axios from 'axios';
import { BASE_URL } from '../api';
import { useResumeProgress } from '../hooks/useResumeProgress';
import { BRAND } from '../constants/brand';
import { RESUME_TEMPLATES, getTemplateRoute, TEMPLATE_COUNT } from '../constants/templates';
import { updateProfile } from '../redux/profileSlice';
import { updateEducation } from '../redux/educationSlice';
import { updateProject } from '../redux/projectSlice';
import { updateExperience } from '../redux/experienceSlice';
import {
  updateAchievements,
  updateExtraCoCurricular,
  updateSkills,
} from '../redux/extraDetailsSlice';
import LazyImage from '../components/ui/LazyImage';

const quickActions = [
  { label: 'Edit resume', to: '/profile', icon: FiEdit3, color: 'from-indigo-500 to-violet-500' },
  { label: 'Templates', to: '/templates', icon: FiFileText, color: 'from-violet-500 to-fuchsia-500' },
  {
    label: 'Download PDF',
    to: getTemplateRoute(1),
    icon: FiDownload,
    color: 'from-emerald-500 to-teal-500',
  },
];

const aiSuggestions = [
  'Add 3–5 bullet points per role with measurable impact.',
  'Include keywords from your target job description.',
  'Keep your summary under 3 lines for ATS scans.',
];

export default function Dashboard() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { percent, sections, completed, total } = useResumeProgress();

  useEffect(() => {
    const load = async () => {
      if (!currentUser?._id) return;
      try {
        const response = await axios.get(
          `${BASE_URL}/data/get-all-resume-data?id=${currentUser._id}`,
          { headers: { authorization: currentUser.token } }
        );
        const resumeData = response.data.resumeData[0];
        if (!resumeData) return;
        dispatch(updateProfile(resumeData.profile));
        dispatch(updateEducation(resumeData.education[0]));
        resumeData.projects?.forEach((project, index) => {
          Object.keys(project).forEach((field) => {
            dispatch(updateProject({ index, field, value: project[field] }));
          });
        });
        resumeData.experience?.forEach((experience, index) => {
          Object.keys(experience).forEach((field) => {
            dispatch(updateExperience({ index, field, value: experience[field] }));
          });
        });
        const { skills, achievements, extraCoCurricular } = resumeData.extraDetails;
        Object.keys(skills || {}).forEach((type) => {
          skills[type]?.forEach((skill, index) => {
            dispatch(updateSkills({ type, index, value: skill }));
          });
        });
        achievements?.forEach((achievement, index) => {
          dispatch(updateAchievements({ index, value: achievement }));
        });
        extraCoCurricular?.forEach((activity, index) => {
          dispatch(updateExtraCoCurricular({ index, value: activity }));
        });
      } catch {
        /* dashboard works without remote data */
      }
    };
    load();
  }, [currentUser, dispatch]);

  const activity = [
    { action: 'Profile section updated', time: 'Recently' },
    { action: 'Resume draft synced', time: 'Auto-save enabled' },
    { action: 'Ready to export PDF', time: percent >= 60 ? 'Now' : 'Complete more sections' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/20 to-violet-50/30">
      <div className="page-container py-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome back
            {currentUser?.username ? `, ${currentUser.username.split(' ')[0]}` : ''}
          </h1>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Your {BRAND.name} dashboard — track progress and ship your resume faster.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass rounded-2xl p-5 sm:p-6 lg:col-span-2"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">My Resumes</h2>
                <p className="text-sm text-slate-500">
                  Primary resume · {TEMPLATE_COUNT} templates available
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="btn-primary shrink-0 py-2 text-xs sm:text-sm"
              >
                <FiPlus aria-hidden /> New section
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RESUME_TEMPLATES.map((t) => (
                <div
                  key={t.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-lg"
                >
                  <LazyImage
                    src={t.preview}
                    alt={t.name}
                    wrapperClassName="h-36 sm:h-40"
                    objectFit="object-contain object-top"
                  />
                  <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{t.name}</p>
                      <p className="text-xs text-slate-500">{percent}% complete</p>
                    </div>
                    <Link
                      to={getTemplateRoute(t.id)}
                      className="rounded-lg bg-indigo-50 px-3 py-1.5 text-center text-xs font-semibold text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white"
                    >
                      Open
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-5 sm:p-6"
          >
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <FiTrendingUp className="text-indigo-600" aria-hidden /> Completion
            </h2>
            <div className="relative mx-auto mt-6 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden>
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#grad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percent * 2.64} 264`}
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute text-2xl font-bold text-slate-900 sm:text-3xl">{percent}%</span>
            </div>
            <p className="mt-4 text-center text-sm text-slate-600">
              {completed} of {total} sections complete
            </p>
            <ul className="mt-4 space-y-2">
              {sections.map((s) => (
                <li key={s.id} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{s.label}</span>
                  <span className={s.done ? 'text-emerald-600' : 'text-slate-400'}>
                    {s.done ? '✓' : '—'}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="glass rounded-2xl p-5 sm:p-6">
            <h3 className="font-semibold text-slate-900">Quick actions</h3>
            <div className="mt-4 space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.to}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-indigo-200 hover:bg-indigo-50/50"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${action.color} text-white`}
                  >
                    <action.icon aria-hidden />
                  </span>
                  <span className="font-medium text-slate-700">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900">
              <FiZap className="text-amber-500" aria-hidden /> AI suggestions
            </h3>
            <ul className="mt-4 space-y-3">
              {aiSuggestions.map((tip) => (
                <li
                  key={tip}
                  className="rounded-lg border border-violet-100 bg-violet-50/50 px-3 py-2 text-sm leading-relaxed text-slate-700"
                >
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-2xl p-5 sm:p-6 md:col-span-2 lg:col-span-1">
            <h3 className="flex items-center gap-2 font-semibold text-slate-900">
              <FiClock aria-hidden /> Recent activity
            </h3>
            <ul className="mt-4 space-y-3">
              {activity.map((item) => (
                <li
                  key={item.action}
                  className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 text-sm last:border-0 sm:flex-row sm:justify-between"
                >
                  <span className="text-slate-700">{item.action}</span>
                  <span className="shrink-0 text-slate-400">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 glass rounded-2xl p-5 sm:p-6">
          <h3 className="font-semibold text-slate-900">Resume analytics</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'ATS score (est.)', value: `${Math.min(95, percent + 20)}%` },
              { label: 'Sections filled', value: `${completed}/${total}` },
              { label: 'Export ready', value: percent >= 50 ? 'Yes' : 'Almost' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-gradient-to-br from-slate-50 to-indigo-50/50 p-4 text-center"
              >
                <p className="text-xl font-bold gradient-text sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
