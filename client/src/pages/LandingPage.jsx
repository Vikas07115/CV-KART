import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import {
  FiCheck,
  FiDownload,
  FiEdit3,
  FiLayers,
  FiZap,
  FiStar,
} from 'react-icons/fi';
import { BRAND } from '../constants/brand';
import { BASE_URL } from '../api';
import { RESUME_TEMPLATES, getTemplateRoute, TEMPLATE_COUNT } from '../constants/templates';
import Footer from '../components/layout/Footer';
import TemplateCard from '../components/ui/TemplateCard';
import TemplatePreviewModal from '../components/ui/TemplatePreviewModal';
import LazyImage from '../components/ui/LazyImage';
import resume1 from '../assets/resume_template1.jpg';
import img1 from '../assets/img1.jpg';
import { updateEducation } from '../redux/educationSlice';
import { updateProfile } from '../redux/profileSlice';
import { updateProject } from '../redux/projectSlice';
import { updateExperience } from '../redux/experienceSlice';
import {
  updateAchievements,
  updateExtraCoCurricular,
  updateSkills,
} from '../redux/extraDetailsSlice';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-48px' },
  transition: { duration: 0.45 },
};

const features = [
  {
    icon: FiEdit3,
    title: 'Live editor',
    desc: 'Split-screen editing with instant preview as you type.',
  },
  {
    icon: FiLayers,
    title: 'Premium templates',
    desc: `${TEMPLATE_COUNT} ATS-friendly layouts for every career stage.`,
  },
  {
    icon: FiDownload,
    title: 'One-click PDF',
    desc: 'Export print-ready resumes without leaving the browser.',
  },
  {
    icon: FiZap,
    title: 'Auto-save drafts',
    desc: 'Never lose progress — drafts sync while you work.',
  },
  {
    icon: FiStar,
    title: 'Smart guidance',
    desc: 'Section completion tracking and writing tips.',
  },
  {
    icon: FiCheck,
    title: 'Secure sign-in',
    desc: 'Google and email authentication with cloud storage.',
  },
];

const steps = [
  { n: '01', title: 'Sign up free', desc: 'Create your account in seconds with Google or email.' },
  { n: '02', title: 'Fill your story', desc: 'Guided sections for profile, education, and experience.' },
  { n: '03', title: 'Pick a template', desc: 'Choose from five professional designs.' },
  { n: '04', title: 'Download & apply', desc: 'Export PDF and start landing interviews.' },
];

const testimonials = [
  {
    quote: 'CV KART helped me rebuild my resume in one evening. The live preview is a game changer.',
    name: 'Priya S.',
    role: 'Software Engineer',
  },
  {
    quote: 'Clean templates and simple flow — exactly what I needed before campus placements.',
    name: 'Rahul M.',
    role: 'Final-year Student',
  },
  {
    quote: 'Finally a resume builder that feels premium without the premium price tag.',
    name: 'Ananya K.',
    role: 'Product Designer',
  },
];

const faqs = [
  {
    q: 'Is CV KART free to use?',
    a: 'Yes. Create, edit, and download resumes with our core features at no cost.',
  },
  {
    q: 'Are templates ATS-friendly?',
    a: 'Our layouts use clear hierarchy and standard sections that parse well in applicant tracking systems.',
  },
  {
    q: 'Can I edit my resume later?',
    a: 'Sign in anytime — your data is saved to your account when you complete the skills section.',
  },
  {
    q: 'How do I export my resume?',
    a: 'Choose a template, review your resume, and click download to get a PDF instantly.',
  },
];

const trusted = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Adobe'];

export default function LandingPage() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!currentUser?._id) return;
    const load = async () => {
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
        achievements?.forEach((a, i) => dispatch(updateAchievements({ index: i, value: a })));
        extraCoCurricular?.forEach((a, i) =>
          dispatch(updateExtraCoCurricular({ index: i, value: a }))
        );
      } catch {
        /* silent — landing page still works without saved data */
      }
    };
    load();
  }, [currentUser, dispatch]);

  const ctaTo = currentUser ? '/dashboard' : '/sign-up';
  const editorTo = currentUser ? '/profile' : '/sign-in';

  return (
    <div className="overflow-x-hidden bg-slate-50">
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-violet-400/25 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />
        </div>
        <div className="page-container relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700">
                <FiZap aria-hidden /> Premium resume platform
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl xl:text-6xl">
                Build resumes that{' '}
                <span className="gradient-text">win interviews</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {BRAND.name} combines live editing, {TEMPLATE_COUNT} beautiful templates, and
                one-click PDF export — the modern way to launch your career.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to={ctaTo} className="btn-primary text-center">
                  {currentUser ? 'Go to dashboard' : 'Start building free'}
                </Link>
                <Link to={editorTo} className="btn-secondary text-center">
                  Open editor
                </Link>
              </div>
              <p className="mt-6 text-sm text-slate-500">
                Trusted by students &amp; professionals · No credit card required
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="glass rounded-2xl p-3 shadow-2xl sm:p-4">
                <LazyImage
                  src={resume1}
                  alt="Sample resume preview on CV KART"
                  wrapperClassName="aspect-[3/4] max-h-[420px] rounded-xl sm:max-h-[480px]"
                  className="rounded-xl"
                  objectFit="object-contain"
                />
                <motion.img
                  src={img1}
                  alt=""
                  className="absolute -bottom-4 -left-4 hidden h-28 w-20 rounded-lg object-cover shadow-xl ring-4 ring-white sm:block lg:h-32 lg:w-24"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                />
                <motion.div
                  className="absolute -right-2 top-6 hidden rounded-xl bg-white px-3 py-2.5 shadow-xl sm:block"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5 }}
                >
                  <p className="text-xs font-semibold text-emerald-600">+47% ATS score</p>
                  <p className="text-[10px] text-slate-500">vs. average resume</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-8 sm:py-10">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
          Trusted by candidates targeting
        </p>
        <div className="page-container">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 opacity-70">
            {trusted.map((name) => (
              <span key={name} className="text-base font-bold text-slate-400 sm:text-lg">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="section-padding">
        <motion.div {...fadeUp} className="page-container max-w-2xl text-center lg:mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
            Everything you need to stand out
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
            Professional tools built for speed, clarity, and recruiter-ready results.
          </p>
        </motion.div>
        <div className="page-container mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ delay: i * 0.04 }}
              className="glass flex flex-col rounded-2xl p-5 transition hover:shadow-xl sm:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-bg text-white shadow-lg">
                <f.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900 sm:text-lg">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="templates" className="section-padding bg-white">
        <motion.div {...fadeUp} className="page-container max-w-2xl text-center lg:mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Resume templates</h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Pick a design, personalize with your data, and export in minutes.
          </p>
        </motion.div>
        <div className="page-container mt-10 template-grid">
          {RESUME_TEMPLATES.map((template, index) => (
            <TemplateCard
              key={template.id}
              template={template}
              index={index}
              onPreview={setPreview}
              useHref={
                currentUser ? getTemplateRoute(template.id) : '/sign-in'
              }
            />
          ))}
        </div>
        <div className="page-container mt-8 text-center">
          <Link to="/templates" className="btn-secondary text-sm">
            View all templates
          </Link>
        </div>
      </section>

      <section id="how-it-works" className="section-padding">
        <motion.div {...fadeUp} className="page-container max-w-2xl text-center lg:mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">How it works</h2>
        </motion.div>
        <div className="page-container mt-10 grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {steps.map((step) => (
            <motion.div key={step.n} {...fadeUp} className="text-center">
              <span className="text-3xl font-black text-indigo-200 sm:text-4xl">{step.n}</span>
              <h3 className="mt-2 text-base font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-padding overflow-hidden bg-slate-900 text-white">
        <motion.div {...fadeUp} className="page-container max-w-2xl text-center lg:mx-auto">
          <h2 className="text-2xl font-bold sm:text-3xl">Loved by job seekers</h2>
        </motion.div>
        <div className="page-container mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <motion.blockquote
              key={t.name}
              {...fadeUp}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-800/50 p-5 backdrop-blur sm:p-6"
            >
              <p className="flex-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="mt-0.5 text-sm text-slate-400">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section id="faq" className="section-padding">
        <motion.div {...fadeUp} className="page-container max-w-2xl text-center lg:mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">FAQ</h2>
        </motion.div>
        <div className="page-container mt-8 max-w-2xl space-y-3 sm:mt-10">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="glass rounded-xl p-4 open:shadow-md sm:p-5"
            >
              <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="page-container">
          <div className="rounded-3xl gradient-bg px-6 py-12 text-center text-white shadow-2xl sm:px-10 sm:py-16">
            <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Ready to build your CV?</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-indigo-100 sm:text-base">
              Join {BRAND.name} today and create a resume you are proud to send.
            </p>
            <Link
              to={ctaTo}
              className="mt-8 inline-flex rounded-xl bg-white px-8 py-3 text-sm font-semibold text-indigo-600 shadow-lg transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
            >
              Get started — it&apos;s free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <TemplatePreviewModal src={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
