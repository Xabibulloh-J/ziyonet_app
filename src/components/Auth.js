import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Auth() {
   const [loading, setLoading] = useState(false);
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [isLogin, setIsLogin] = useState(true);
   
   const handleAuth = async (e) => {
      e.preventDefault();
      setLoading(true);
      
      const { error } = isLogin
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
      
      if (error) alert(error.message);
      setLoading(false);
   };
   
   return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold text-center mb-6">
      {isLogin ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
      </h2>
      <form onSubmit={handleAuth}>
      <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full p-3 mb-4 border rounded-lg"
      required
      />
      <input
      type="password"
      placeholder="Parol"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full p-3 mb-4 border rounded-lg"
      required
      />
      <button
      type="submit"
      disabled={loading}
      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-medium"
      >
      {loading ? 'Yuklanmoqda...' : isLogin ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
      </button>
      </form>
      <p className="text-center mt-4 text-sm">
      {isLogin ? 'Hisobingiz yo‘qmi?' : 'Hisobingiz bormi?'}{' '}
      <button
      onClick={() => setIsLogin(!isLogin)}
      className="text-purple-600 font-medium"
      >
      {isLogin ? 'Ro‘yxatdan o‘tish' : 'Kirish'}
      </button>
      </p>
      </div>
   );
}