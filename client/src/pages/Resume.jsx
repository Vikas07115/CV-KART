import { lazy, Suspense, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { parseTemplateIdFromParam } from '../constants/templates';
import PageLoader from '../components/ui/PageLoader';

const Template1 = lazy(() => import('../components/ResumeTemplates/Template1'));
const Template2 = lazy(() => import('../components/ResumeTemplates/Template2'));
const Template3 = lazy(() => import('../components/ResumeTemplates/Template3'));
const Template4 = lazy(() => import('../components/ResumeTemplates/Template4'));
const Template5 = lazy(() => import('../components/ResumeTemplates/Template5'));

const TEMPLATE_COMPONENTS = {
  1: Template1,
  2: Template2,
  3: Template3,
  4: Template4,
  5: Template5,
};

export default function Resume() {
  const { template } = useParams();
  const templateId = useMemo(() => parseTemplateIdFromParam(template), [template]);
  const ActiveTemplate = TEMPLATE_COMPONENTS[templateId] ?? Template1;

  return (
    <Suspense fallback={<PageLoader label="Loading template…" />}>
      <ActiveTemplate />
    </Suspense>
  );
}
