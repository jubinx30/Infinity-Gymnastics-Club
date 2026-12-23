import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Pencil, CheckCircle2, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import EmptyState from '../components/common/EmptyState';
import { useAuth } from '../hooks/useAuth';
import { PROGRAMS } from '../data/programs';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [form, setForm] = useState({
    parentName: user?.parentName || '',
    phone: user?.phone || '',
    studentName: user?.studentName || '',
    program: user?.program || '',
  });

  if (!user) {
    return (
      <div className="space-y-4 pb-6">
        <PageHeader title="Parent Profile" />
        <div className="px-4">
          <EmptyState
            icon={User}
            title="Not Signed In"
            description="Sign in with your parent account to view student and enrollment details."
            actionLabel="Go to Login"
            onAction={() => navigate('/login')}
          />
        </div>
      </div>
    );
  }

  function startEditing() {
    setForm({
      parentName: user.parentName || '',
      phone: user.phone || '',
      studentName: user.studentName || '',
      program: user.program || '',
    });
    setSavedBanner(false);
    setIsEditing(true);
  }

  function handleSave(e) {
    e.preventDefault();
    if (!form.parentName.trim()) return;
    updateProfile({
      parentName: form.parentName.trim(),
      phone: form.phone.trim(),
      studentName: form.studentName.trim(),
      program: form.program,
    });
    setIsEditing(false);
    setSavedBanner(true);
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader
        title="My Profile"
        subtitle={user.email}
        rightAction={
          !isEditing && (
            <button
              type="button"
              onClick={startEditing}
              className="inline-flex items-center gap-1 rounded-full bg-igc-ice px-3 py-1.5 text-xs font-bold text-igc-blue hover:bg-igc-blue hover:text-white transition"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
          )
        }
      />

      <div className="px-4 space-y-4">
        {user.isDemo && (
          <div className="rounded-xl bg-[#edf3fc] border border-[#d6e4fa] px-3.5 py-2 text-xs font-bold text-igc-blue">
            Prototype Demo Session
          </div>
        )}

        {savedBanner && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Profile details updated.</span>
          </div>
        )}

        {isEditing ? (
          <form
            onSubmit={handleSave}
            className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3"
          >
            <div className="flex items-center justify-between pb-1">
              <h2 className="text-sm font-extrabold text-igc-navy">Edit Profile Details</h2>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                aria-label="Cancel editing"
                className="text-slate-400 hover:text-igc-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <Input
              label="Parent / Guardian Name"
              name="parentName"
              value={form.parentName}
              onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
              required
            />

            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            />

            <Input
              label="Student Name & Age"
              name="studentName"
              value={form.studentName}
              onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
            />

            <Input
              as="select"
              label="Selected Program"
              name="program"
              value={form.program}
              onChange={(e) => setForm((p) => ({ ...p, program: e.target.value }))}
            >
              <option value="">Select program</option>
              {PROGRAMS.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </Input>

            <div className="flex gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                Save Changes
              </Button>
            </div>
          </form>
        ) : (
          <div className="rounded-2xl bg-white p-4 shadow-card border border-slate-100 space-y-3 text-sm">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-igc-blue text-white font-extrabold text-lg">
                {(user.parentName || user.name || 'P').charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-extrabold text-igc-navy text-base leading-tight">
                  {user.parentName || user.name}
                </p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="font-bold text-slate-500">Phone</span>
                <span className="font-semibold text-igc-navy">{user.phone || 'Not set'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-bold text-slate-500">Student</span>
                <span className="font-semibold text-igc-navy">
                  {user.studentName || 'Not set'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-bold text-slate-500">Program</span>
                <span className="font-semibold text-igc-navy">{user.program || 'Not set'}</span>
              </div>
            </div>

            <Button type="button" variant="outline" fullWidth onClick={startEditing}>
              <Pencil className="h-4 w-4" />
              Edit Profile Details
            </Button>
          </div>
        )}

        <Button
          variant="primary"
          fullWidth
          onClick={() => {
            logout();
            navigate('/login');
          }}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
