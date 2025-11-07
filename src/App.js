import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import Feed from './components/Feed';
import CreatePost from './components/CreatePost';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">ZiyoNet</h1>
          {session && (
            <button
              onClick={() => supabase.auth.signOut()}
              className="bg-white text-purple-600 px-4 py-2 rounded-full text-sm font-medium"
            >
              Chiqish
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {!session ? (
          <Auth />
        ) : (
          <>
            <CreatePost />
            <Feed />
          </>
        )}
      </main>
    </div>
  );
}

export default App;