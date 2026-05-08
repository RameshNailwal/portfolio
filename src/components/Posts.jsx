import { useState, useRef } from 'react';
import { Upload, Image, FileText, X, Plus, Eye, Download, Trash2 } from 'lucide-react';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  const handleFiles = (files) => {
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/') && file.type !== 'application/pdf') return;
      const reader = new FileReader();
      reader.onload = (e) => {
        setPosts((prev) => [
          {
            id: Date.now() + Math.random(),
            name: file.name,
            type: file.type,
            size: (file.size / 1024).toFixed(1) + ' KB',
            url: e.target.result,
            date: new Date().toLocaleDateString(),
            caption: '',
          },
          ...prev,
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const updateCaption = (id, caption) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, caption } : p)));
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <section id="posts" className="py-24 bg-linear-to-b from-transparent to-purple-950/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-2 tracking-widest uppercase text-sm">Share & Showcase</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Posts</span>
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-purple-600 to-cyan-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-400 max-w-xl mx-auto">Upload and share images, certificates, PDFs, or any work you want to showcase.</p>
        </div>

        {/* Upload area */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 mb-12 ${
            dragging
              ? 'border-purple-400 bg-purple-600/10 scale-[1.01]'
              : 'border-white/15 hover:border-purple-500/50 hover:bg-white/2'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*,application/pdf"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <div className="flex flex-col items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl bg-linear-to-br from-purple-600 to-cyan-500 flex items-center justify-center transition-transform duration-300 ${dragging ? 'scale-110' : ''}`}>
              <Upload size={28} className="text-white" />
            </div>
            <div>
              <p className="text-lg font-semibold text-white mb-1">
                {dragging ? 'Drop your files here!' : 'Drag & Drop or Click to Upload'}
              </p>
              <p className="text-gray-400 text-sm">Supports PNG, JPG, GIF, WEBP, PDF</p>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
              className="flex items-center gap-2 px-5 py-2 bg-linear-to-r from-purple-600 to-cyan-600 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Plus size={16} /> Choose Files
            </button>
          </div>
        </div>

        {/* Posts grid */}
        {posts.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <div className="flex justify-center gap-4 mb-4 opacity-30">
              <Image size={48} />
              <FileText size={48} />
            </div>
            <p>No posts yet. Upload something above!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-300 group hover:scale-[1.02]"
              >
                {/* Thumbnail */}
                <div className="relative h-48 bg-linear-to-br from-purple-900/30 to-cyan-900/30 overflow-hidden">
                  {post.type.startsWith('image/') ? (
                    <img
                      src={post.url}
                      alt={post.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <FileText size={48} className="text-red-400" />
                      <span className="text-xs text-gray-400 font-medium">PDF Document</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => setPreview(post)}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                    >
                      <Eye size={18} className="text-white" />
                    </button>
                    <a
                      href={post.url}
                      download={post.name}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                    >
                      <Download size={18} className="text-white" />
                    </a>
                    <button
                      onClick={() => deletePost(post.id)}
                      className="p-2 bg-red-500/40 backdrop-blur-sm rounded-lg hover:bg-red-500/60 transition-colors"
                    >
                      <Trash2 size={18} className="text-white" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {post.type.startsWith('image/') ? (
                      <Image size={14} className="text-purple-400 shrink-0" />
                    ) : (
                      <FileText size={14} className="text-red-400 shrink-0" />
                    )}
                    <p className="text-white text-sm font-medium truncate">{post.name}</p>
                  </div>
                  <p className="text-gray-500 text-xs mb-3">{post.date} · {post.size}</p>
                  <input
                    type="text"
                    placeholder="Add a caption..."
                    value={post.caption}
                    onChange={(e) => updateCaption(post.id, e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Preview modal */}
        {preview && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setPreview(null)}
          >
            <div
              className="glass rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span className="text-white font-medium">{preview.name}</span>
                <button onClick={() => setPreview(null)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="p-4 overflow-auto max-h-[75vh]">
                {preview.type.startsWith('image/') ? (
                  <img src={preview.url} alt={preview.name} className="w-full rounded-xl object-contain" />
                ) : (
                  <iframe src={preview.url} title={preview.name} className="w-full h-[65vh] rounded-xl border-0" />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
