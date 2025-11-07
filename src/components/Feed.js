import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import CreatePost from './CreatePost';

export default function Feed() {
   const [posts, setPosts] = useState([]);
   const [loading, setLoading] = useState(true);
   
   const fetchPosts = async () => {
      setLoading(true);
      const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        likes(count),
        comments(count),
        profiles:auth.users!user_id (email)
      `)
         .order('created_at', { ascending: false });
         
         if (error) {
            console.error(error);
         } else {
            setPosts(data);
         }
         setLoading(false);
      };
      
      useEffect(() => {
         fetchPosts();
      }, []);
      
      const toggleLike = async (postId, isLiked) => {
         if (isLiked) {
            await supabase.from('likes').delete().match({ post_id: postId });
         } else {
            await supabase.from('likes').insert({ post_id: postId });
         }
         fetchPosts();
      };
      
      return (
         <div>
         <CreatePost onNewPost={fetchPosts} />
         {loading ? (
            <p className="text-center">Yuklanmoqda...</p>
         ) : (
            posts.map((post) => (
               <PostCard
               key={post.id}
               post={post}
               onLike={() => toggleLike(post.id, post.likes[0]?.count > 0)}
               refresh={fetchPosts}
               />
            ))
         )}
         </div>
      );
   }
   
   // Post Card komponenti
   function PostCard({ post, onLike, refresh }) {
      const [comment, setComment] = useState('');
      const [showComments, setShowComments] = useState(false);
      const [comments, setComments] = useState([]);
      const user = supabase.auth.getUser();
      const isLiked = post.likes[0]?.count > 0;
      
      const addComment = async (e) => {
         e.preventDefault();
         if (!comment.trim()) return;
         
         await supabase.from('comments').insert({
            post_id: post.id,
            content: comment,
         });
         setComment('');
         loadComments();
      };
      
      const loadComments = async () => {
         const { data } = await supabase
         .from('comments')
         .select('*, profiles:auth.users!user_id (email)')
         .eq('post_id', post.id)
         .order('created_at', { ascending: true });
         setComments(data);
      };
      
      useEffect(() => {
         if (showComments) loadComments();
      }, [showComments]);
      
      return (
         <div className="bg-white p-6 rounded-xl shadow-md mb-6">
         {/* User */}
         <div className="flex items-center mb-3">
         <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
         <p className="ml-3 font-medium">{post.profiles?.email?.split('@')[0] || 'Foydalanuvchi'}</p>
         </div>
         
         {/* Content */}
         {post.content && <p className="mb-3">{post.content}</p>}
         
         {/* Media */}
         {post.image_url && (
            <img src={post.image_url} alt="post" className="w-full rounded-lg mb-3" />
         )}
         {post.video_url && (
            <video controls className="w-full rounded-lg mb-3">
            <source src={post.video_url} />
            </video>
         )}
         
         {/* Actions */}
         <div className="flex items-center justify-between text-sm text-gray-600">
         <button
         onClick={onLike}
         className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : ''}`}
         >
         <span>{isLiked ? '❤️' : '🤍'}</span>
         <span>{post.likes[0]?.count || 0} ta</span>
         </button>
         <button
         onClick={() => setShowComments(!showComments)}
         className="flex items-center space-x-1"
         >
         <span>💬</span>
         <span>{post.comments[0]?.count || 0} ta</span>
         </button>
         </div>
         
         {/* Comments */}
         {showComments && (
            <div className="mt-4 pt-4 border-t">
            {comments.map((c) => (
               <div key={c.id} className="mb-2 text-sm">
               <strong>{c.profiles?.email?.split('@')[0]}:</strong> {c.content}
               </div>
            ))}
            <form onSubmit={addComment} className="flex mt-2">
            <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Izoh qoldiring..."
            className="flex-1 p-2 border rounded-l-lg text-sm"
            />
            <button
            type="submit"
            className="bg-purple-600 text-white px-4 rounded-r-lg text-sm"
            >
            Yuborish
            </button>
            </form>
            </div>
         )}
         </div>
      );
   }