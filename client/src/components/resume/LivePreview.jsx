import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

export default function LivePreview() {
  const profile = useSelector((s) => s.profileDetails);
  const education = useSelector((s) => s.educationDetails);
  const projects = useSelector((s) => s.projectDetails);
  const experience = useSelector((s) => s.experienceDetails);

  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Your Name';
  const topProjects = (projects || []).filter((p) => p?.title?.trim()).slice(0, 2);
  const topJobs = (experience || []).filter((e) => e?.company?.trim()).slice(0, 2);

  return (
    <motion.div
      layout
      className="glass overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
    >
      <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wider text-indigo-100">Live preview</p>
      </div>
      <div className="max-h-[calc(100vh-12rem)] overflow-y-auto p-5 text-[11px] leading-relaxed text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">{name}</h2>
        <p className="mt-1 text-indigo-600">
          {[profile.email, profile.mobile].filter(Boolean).join(' · ')}
        </p>
        {profile.aboutMe && (
          <p className="mt-3 text-slate-600 line-clamp-4">{profile.aboutMe}</p>
        )}

        {education?.college && (
          <section className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-900">Education</h3>
            <p className="mt-1 font-medium">{education.college}</p>
            <p className="text-slate-500">
              {[education.field, education.branch].filter(Boolean).join(' — ')}
            </p>
          </section>
        )}

        {topJobs.length > 0 && (
          <section className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-900">Experience</h3>
            {topJobs.map((job, i) => (
              <div key={i} className="mt-2">
                <p className="font-medium">{job.role || 'Role'}</p>
                <p className="text-slate-500">{job.company}</p>
              </div>
            ))}
          </section>
        )}

        {topProjects.length > 0 && (
          <section className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-900">Projects</h3>
            {topProjects.map((p, i) => (
              <div key={i} className="mt-2">
                <p className="font-medium">{p.title}</p>
                {p.description && (
                  <p className="text-slate-500 line-clamp-2">{p.description.replace(/<[^>]+>/g, '')}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {!profile.firstName && !education?.institution && (
          <p className="mt-8 text-center text-slate-400">
            Start filling the form — your resume preview updates instantly.
          </p>
        )}
      </div>
    </motion.div>
  );
}
