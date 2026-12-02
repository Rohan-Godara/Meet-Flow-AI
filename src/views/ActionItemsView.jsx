import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  UserCheck, 
  Calendar, 
  Share2, 
  Filter, 
  Search, 
  Loader2, 
  CheckSquare
} from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function ActionItemsView({ actionItems = [], onToggleActionItem, onAddActionItem, showToast }) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [notionSyncing, setNotionSyncing] = useState(false);

  const [newTask, setNewTask] = useState({
    task: '',
    assignee: 'Alex Rivera',
    deadline: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    meetingTitle: 'Manual Action Item'
  });

  const filteredItems = actionItems.filter(item => {
    const matchesFilter = filter === 'all' || 
      (filter === 'pending' && item.status === 'Pending') ||
      (filter === 'completed' && item.status === 'Completed');
    
    const matchesSearch = item.task.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.assignee.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meetingTitle.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTask.task.trim()) return;

    onAddActionItem(newTask);
    setShowAddModal(false);
    setNewTask({
      task: '',
      assignee: 'Alex Rivera',
      deadline: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      meetingTitle: 'Manual Action Item'
    });
    showToast('success', 'Action Item Added', 'Created new task and assigned owner.');
  };

  const handleNotionSyncAll = async () => {
    setNotionSyncing(true);
    try {
      const res = await fetch('/api/notion/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meetingTitle: 'Meet Flow Action Items Export',
          summary: `Current Action Items Tracker (${actionItems.length} tasks)`,
          decisions: ['Synced directly from Meet Flow Action Items view.'],
          actionItems
        })
      });
      const data = await res.json();

      if (res.ok) {
        showToast('success', 'Synced to Notion!', 'Sent action items table to Notion via Swytchcode');
      } else {
        showToast('error', 'Notion Sync Failed', data.error);
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setNotionSyncing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <SwytchBadge method="notion.comment.create" text="Notion Integration" />
            <span className="text-xs text-indigo-300 font-mono">{actionItems.length} Total Tasks</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Action Items Management</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track extracted meeting tasks, assigned owners, deadlines, and sync to Notion database via Swytchcode.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleNotionSyncAll}
            disabled={notionSyncing}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {notionSyncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
            <span>Sync to Notion</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold gradient-bg text-white shadow-lg hover:opacity-95 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card rounded-xl p-3 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          {['all', 'pending', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                filter === f
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search task or assignee..."
            className="pl-8 pr-3 py-1 rounded-lg text-xs glass-input w-56"
          />
        </div>
      </div>

      {/* Action Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-white/10">
            <CheckSquare className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-white">No action items found</p>
            <p className="text-xs text-slate-400 mt-1">Try clearing your search filter or add a new task.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`glass-card p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                item.status === 'Completed'
                  ? 'border-emerald-500/20 bg-slate-950/40 opacity-75'
                  : 'border-white/10 hover:border-indigo-500/30'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  onClick={() => onToggleActionItem(item.id)}
                  className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {item.status === 'Completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>

                <div className="space-y-1">
                  <h4 className={`text-sm font-semibold ${item.status === 'Completed' ? 'line-through text-slate-400' : 'text-white'}`}>
                    {item.task}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1 font-medium text-indigo-300">
                      <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                      {item.assignee}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      Due {item.deadline}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                      {item.meetingTitle}
                    </span>
                  </div>
                </div>
              </div>

              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shrink-0 ${
                item.status === 'Completed'
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
              }`}>
                {item.status}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-bounce-in">
          <div className="glass-card rounded-2xl p-6 border border-white/10 max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Create Action Item</h3>
            
            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Task Description *</label>
                <input
                  type="text"
                  required
                  value={newTask.task}
                  onChange={(e) => setNewTask({ ...newTask, task: e.target.value })}
                  placeholder="Task title..."
                  className="w-full px-3 py-2 rounded-xl glass-input"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Assigned Person</label>
                <input
                  type="text"
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                  placeholder="Assignee name"
                  className="w-full px-3 py-2 rounded-xl glass-input"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Deadline Date</label>
                <input
                  type="date"
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl font-bold gradient-bg text-white shadow-lg"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
