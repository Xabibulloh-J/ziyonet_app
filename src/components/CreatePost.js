import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function CreatePost({ onNewPost }) {
   const [content, setContent] = useState('');
   const [file, setFile] = useState(null);
   const [uploading, setUploading] = useState(false);
   
   const handleSubmit = async (e) => {
      e.preventDefault();
      if (!content.trim() && !file) return;
      
      setUploading(true);
      
      let image_url = null;
      let video_url = null;
      
      if (file) {
         const fileExt = file.name.split('.').pop();
         const fileName = `${Math.random()}.${fileExt}`;
         const { error: uploadError, data } = await supabase.storage
         .from('posts')
         .upload(fileName, file);
         
         if (uploadError) {
            alert(uploadError.message);
            setUploading(false);
            return;
         }
         
         const { data: { publicUrl } } = supabase.storage
         .from('posts')
         .getPublicUrl(fileName);
         
         if (file.type.startsWith('image/')) image_url = publicUrl;
         if (file.type.startsWith('video/')) video_url = publicUrl;
      }
      
      const { error } = await supabase
      .from('posts')
      .insert({
         content: content.trim(),
         image_url,
         video_url,
      });
      
      if (error) alert(error.message);
      else {
         setContent('');
         setFile(null);
         onNewPost?.();
      }
      
      setUploading(false);
   };
   
   return (
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-6">
      <textarea
      placeholder="Nima haqida o‘ylayapsiz?"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      className="w-full p-3 border rounded-lg resize-none h-24"
      />
      <div className="flex justify-between items-center mt-3">
      <input
      type="file"
      accept="image/*,video/*"
      onChange={(e) => setFile(e.target.files[0])}
      className="text-sm"
      />
      <button
      type="submit"
      disabled={uploading}
      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-medium"
      >
      {uploading ? 'Yuborilmoqda...' : 'Post joylash'}
      </button>
      </div>
      </form>
   );
}