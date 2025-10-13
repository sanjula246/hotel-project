import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useToast } from './hooks/useToast';
import { AuthForm } from './components/AuthForm';
import { ReservationForm } from './components/ReservationForm';
import { LogOut } from 'lucide-react';

function AppContent() {
  const { user, loading, signOut } = useAuth();
  const { showToast, ToastContainer } = useToast();

  const handleSuccess = (message: string) => {
    showToast(message, 'success');
  };

  const handleError = (message: string) => {
    showToast(message, 'error');
  };

  const handleSignOut = async () => {
    await signOut();
    showToast('Signed out successfully', 'success');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <ToastContainer />

      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Granbell Hotel</h1>
            {user && (
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                <LogOut size={20} />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center justify-center gap-8">
          {!user ? (
            <>
              <div className="text-center mb-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Welcome to Granbell Hotel
                </h2>
                <p className="text-gray-600">Sign in or create an account to make a reservation</p>
              </div>
              <AuthForm onSuccess={handleSuccess} onError={handleError} />
            </>
          ) : (
            <>
              <div className="text-center mb-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Welcome back!
                </h2>
                <p className="text-gray-600">Create a new reservation for your stay</p>
              </div>
              <ReservationForm onSuccess={handleSuccess} onError={handleError} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
