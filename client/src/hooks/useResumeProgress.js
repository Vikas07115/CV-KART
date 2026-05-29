import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const countFilled = (obj, keys) =>
  keys.filter((k) => {
    const v = obj?.[k];
    return v !== undefined && v !== null && String(v).trim() !== '';
  }).length;

export function useResumeProgress() {
  const profile = useSelector((s) => s.profileDetails);
  const education = useSelector((s) => s.educationDetails);
  const projects = useSelector((s) => s.projectDetails);
  const experience = useSelector((s) => s.experienceDetails);
  const extra = useSelector((s) => s.extraDetails);

  return useMemo(() => {
    const profileKeys = ['firstName', 'lastName', 'email', 'mobile', 'aboutMe'];
    const eduKeys = ['college', 'field', 'branch', 'startYear', 'endYear'];
    const profileScore = countFilled(profile, profileKeys) / profileKeys.length;
    const eduScore = countFilled(education, eduKeys) / eduKeys.length;

    const hasProject = projects?.some?.(
      (p) => p?.title?.trim() || p?.description?.trim()
    );
    const hasExperience = experience?.some?.(
      (e) => e?.company?.trim() || e?.role?.trim()
    );

    const skillsCount =
      (extra?.skills?.languages?.filter(Boolean).length || 0) +
      (extra?.skills?.web?.filter(Boolean).length || 0);

    const sections = [
      { id: 'profile', label: 'Profile', done: profileScore >= 0.6 },
      { id: 'education', label: 'Education', done: eduScore >= 0.5 },
      { id: 'projects', label: 'Projects', done: !!hasProject },
      { id: 'experience', label: 'Experience', done: !!hasExperience },
      { id: 'extraDetails', label: 'Skills & Extras', done: skillsCount > 0 },
    ];

    const completed = sections.filter((s) => s.done).length;
    const percent = Math.round((completed / sections.length) * 100);

    return { sections, percent, completed, total: sections.length };
  }, [profile, education, projects, experience, extra]);
}
