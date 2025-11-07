import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function Profile() {
   const [userPosts, setUserPosts] = useState([]);
   const user = supabase.auth.getUser();
   
   useEffect(() => {
      const fetchUserPosts = async () => {
         const { data: { user } } = await supabase.auth.getUser();
         if (user) {
            const { data } = await supabase
            .from('posts')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });
            setUserPosts(data);
         }
      };
      fetchUserPosts();
   }, []);
   
   return (
      <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4"></div>
      <h2 className="text-xl font-bold">{user?.data?.user?.email}</h2>
      <p className="text-gray-600">{userPosts.length} ta post</p>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4">
      {userPosts.map((post) => (
         <div key={post.id} className="bg-white p-4 rounded-lg shadow">
         {post.content && <p>{post.content}</p>}
         {post.image_url && <img src={post.image_url} className="mt-2 rounded" />}
         </div>
      ))}
      </div>
      </div>
   );
}