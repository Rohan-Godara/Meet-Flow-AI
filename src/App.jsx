import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Toast from './components/Toast';

import AuthView from './views/AuthView';
import DashboardView from './views/DashboardView';
import ScheduleView from './views/ScheduleView';
import AgendaView from './views/AgendaView';
import SummaryView from './views/SummaryView';
import ActionItemsView from './views/ActionItemsView';
import FollowupEmailView from './views/FollowupEmailView';
import IntegrationsView from './views/IntegrationsView';

export default function App() {
  const [user, setUser] = useState({
    id: "usr-1",
    name: "Rohan Godara",
    email: "rohangodara8@gmail.com",
    avatar: "RG"
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    upcoming: [],
    recent: [],
    actionItems: [],
    stats: {}
  });
  const [selectedMeetingForEmail, setSelectedMeetingForEmail] = useState(null);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/dashboard');
      const data = await res.json();
      setDashboardData(data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    }
  };

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleAuthSuccess = (loggedUser) => {
    setUser(loggedUser);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    showToast('info', 'Signed Out', 'You have been logged out of Meet Flow.');
  };

  const handleToggleActionItem = async (id) => {
    try {
      const res = await fetch(`/api/action-items/${id}/toggle`, { method: 'PATCH' });
      const data = await res.json();
      if (res.ok) {
        setDashboardData(prev => ({
          ...prev,
          actionItems: prev.actionItems.map(a => a.id === id ? data.actionItem : a)
        }));
      }
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  const handleAddActionItem = async (newTask) => {
    try {
      const res = await fetch('/api/action-items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      });
      const data = await res.json();
      if (res.ok) {
        setDashboardData(prev => ({
          ...prev,
          actionItems: [data.actionItem, ...prev.actionItems]
        }));
      }
    } catch (err) {
      console.error('Add action item error:', err);
    }
  };

  const handleScheduleSuccess = (newMeeting) => {
    setDashboardData(prev => ({
      ...prev,
      upcoming: [newMeeting, ...prev.upcoming],
      stats: {
        ...prev.stats,
        totalMeetings: (prev.stats.totalMeetings || 0) + 1
      }
    }));
  };

  const handleSummaryGenerated = (meeting, newActionItems) => {
    setDashboardData(prev => ({
      ...prev,
      recent: [meeting, ...prev.recent],
      actionItems: [...newActionItems, ...prev.actionItems]
    }));
    setSelectedMeetingForEmail(meeting);
  };

  // Render Authentication View if no active user session
  if (!user) {
    return (
      <>
        <AuthView onAuthSuccess={handleAuthSuccess} showToast={showToast} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#030712] text-slate-100 font-sans">
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          onLogout={handleLogout}
        />

        {/* Dynamic View Container */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              data={dashboardData}
              onToggleActionItem={handleToggleActionItem}
              setActiveTab={setActiveTab}
              onSelectMeetingForEmail={(meeting) => setSelectedMeetingForEmail(meeting)}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              onScheduleSuccess={handleScheduleSuccess}
              showToast={showToast}
            />
          )}

          {activeTab === 'agenda' && (
            <AgendaView showToast={showToast} />
          )}

          {activeTab === 'transcript' && (
            <SummaryView
              onSummaryGenerated={handleSummaryGenerated}
              setActiveTab={setActiveTab}
              showToast={showToast}
            />
          )}

          {activeTab === 'action-items' && (
            <ActionItemsView
              actionItems={dashboardData.actionItems}
              onToggleActionItem={handleToggleActionItem}
              onAddActionItem={handleAddActionItem}
              showToast={showToast}
            />
          )}

          {activeTab === 'email' && (
            <FollowupEmailView
              selectedMeeting={selectedMeetingForEmail}
              actionItems={dashboardData.actionItems}
              showToast={showToast}
            />
          )}

          {activeTab === 'integrations' && (
            <IntegrationsView showToast={showToast} />
          )}
        </main>
      </div>

      {/* Toast Notification Manager */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
