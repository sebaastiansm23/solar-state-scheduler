import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { useTheme } from './ThemeProvider';
import { Moon, Sun, LogOut } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Layout = () => {
  const { session, profile, isLoading, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-500">Loading...</div>;
  }

  if (!session || !profile) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!profile.active) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
        <div className="p-8 max-w-md w-full bg-white dark:bg-slate-800 rounded-xl shadow-xl text-center">
          <h1 className="text-2xl font-bold mb-4 text-red-500">Account Deactivated</h1>
          <p>Your account has been deactivated. Contact your admin.</p>
          <button onClick={signOut} className="mt-6 text-seafoam-500 hover:underline">Log Out</button>
        </div>
      </div>
    );
  }

  const roleColors = {
    admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    caller: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    closer: 'bg-seafoam-100 text-seafoam-800 dark:bg-seafoam-900/30 dark:text-seafoam-300'
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-seafoam-400 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold">SS</span>
            </div>
            <span className="text-xl font-bold text-slate-800 dark:text-white hidden sm:block">
              Solar State Scheduler
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{profile.name}</span>
                <span className={cn("text-[10px] uppercase font-bold px-2 py-0.5 rounded-full", roleColors[profile.role])}>
                  {profile.role}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>

            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={signOut}
              className="p-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              title="Log Out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};