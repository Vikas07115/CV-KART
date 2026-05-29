import { lazy, Suspense } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './redux/store';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/layout/Navbar';
import Layout from './components/Layout';
import EditorShell from './components/layout/EditorShell';
import PageLoader from './components/ui/PageLoader';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const SignIn = lazy(() => import('./pages/Auth/SignIn'));
const SignUp = lazy(() => import('./pages/Auth/SignUp'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const UserProfile = lazy(() => import('./pages/UserProfile'));
const Templates = lazy(() => import('./pages/Templates'));
const Resume = lazy(() => import('./pages/Resume'));
const Contact = lazy(() => import('./components/Contact'));
const Profile = lazy(() => import('./components/Profile'));
const Education = lazy(() => import('./components/Education'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const ExtraDetails = lazy(() => import('./components/ExtraDetails'));
const ErrorPage = lazy(() => import('./pages/ErrorPage'));

function AppShell() {
  const location = useLocation();
  const hideNavPadding = location.pathname === '/';

  return (
    <>
      <Navbar variant={location.pathname === '/' ? 'glass' : 'default'} />
      <main className={hideNavPadding ? 'overflow-x-hidden' : 'min-h-[calc(100vh-4rem)] overflow-x-hidden'}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/user-profile" element={<UserProfile />} />
              <Route path="/templates" element={<Templates />} />
              <Route element={<EditorShell />}>
                <Route path="/profile" element={<Profile />} />
                <Route path="/education" element={<Education />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/extraDetails" element={<ExtraDetails />} />
              </Route>
              <Route path="/resume/:template" element={<Resume />} />
              <Route path="/contact-us" element={<Contact />} />
              <Route path="*" element={<ErrorPage />} />
            </Route>
          </Routes>
        </Suspense>
      </main>
      <ToastContainer position="top-right" theme="colored" />
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<PageLoader />} persistor={persistor}>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
