import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './style.css';
import { AppLayout } from './ui/AppLayout';
import { DailyTrackerPage } from './ui/pages/DailyTrackerPage';
import { InsightsPage } from './ui/pages/InsightsPage';
import { MentorDashboardPage } from './ui/pages/MentorDashboardPage';
import { TimelinePage } from './ui/pages/TimelinePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DailyTrackerPage /> },
      { path: 'insights', element: <InsightsPage /> },
      { path: 'mentor', element: <MentorDashboardPage /> },
      { path: 'timeline', element: <TimelinePage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);


