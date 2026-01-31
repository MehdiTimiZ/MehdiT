import React, { useState, useEffect } from 'react';
import { User, ForumPost } from '../types';
import { MessageSquare, Heart, Send, MessageCircle, MoreHorizontal, Image, Smile } from 'lucide-react';
import { fetchForumPosts, createForumPost, togglePostLike, addPostComment } from '../services/api';

interface ForumProps {
  user: User;
}

export const Forum: React.FC<ForumProps> = ({ user }) => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await fetchForumPosts();
    setPosts(data);
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    
    setIsPosting(true);
    await createForumPost(user, newPostContent);
    setNewPostContent('');
    setIsPosting(false);
    loadPosts();
  };

  const handleLike = async (postId: string) => {
      await togglePostLike(postId, user.id);
      loadPosts(); // Refresh to show new like count
  };

  const handleReplySubmit = async (postId: string) => {
      if (!replyContent.trim()) return;
      await addPostComment(postId, user, replyContent);
      setReplyContent('');
      setReplyingTo(null);
      loadPosts();
  };

  // Helper to highlight @mentions
  const renderContentWithTags = (content: string) => {
    const parts = content.split(/(@[\w\s]+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('@')) {
        return <span key={i} className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer">{part}</span>;
      }
      return part;
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Community Feed</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">See what's happening with the team</p>
      </div>

      {/* New Post Input Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex gap-4">
              <img src={user.avatar} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-600" alt="User" />
              <div className="flex-1">
                  <textarea 
                    value={newPostContent}
                    onChange={e => setNewPostContent(e.target.value)}
                    placeholder={`What's on your mind, ${user.name}?`}
                    className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-lg p-3 text-slate-900 dark:text-white focus:ring-0 resize-none h-20 placeholder-slate-500 dark:placeholder-slate-400 text-base"
                  />
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/50">
                      <div className="flex gap-2">
                          <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors" title="Add Photo">
                              <Image className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors" title="Add Emoji">
                              <Smile className="w-5 h-5" />
                          </button>
                      </div>
                      <button 
                        onClick={handleCreatePost}
                        disabled={isPosting || !newPostContent.trim()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-1.5 rounded-lg font-semibold text-sm flex items-center gap-2 disabled:opacity-50 transition-all shadow-sm"
                      >
                          <Send className="w-4 h-4" /> Post
                      </button>
                  </div>
              </div>
          </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
          {posts.map(post => {
              const isLiked = post.likes.includes(user.id);
              return (
                  <div key={post.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                      {/* Post Header */}
                      <div className="p-4 flex justify-between items-start">
                          <div className="flex items-center gap-3">
                              <img src={post.authorAvatar} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-600" alt={post.authorName} />
                              <div>
                                  <h4 className="font-bold text-slate-900 dark:text-white text-base">{post.authorName}</h4>
                                  <span className="text-xs text-slate-500 dark:text-slate-400">{post.timestamp}</span>
                              </div>
                          </div>
                          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                              <MoreHorizontal className="w-5 h-5" />
                          </button>
                      </div>

                      {/* Content */}
                      <div className="px-4 pb-2 text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                          {renderContentWithTags(post.content)}
                      </div>

                      {/* Stats */}
                      <div className="px-4 py-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700">
                           <div className="flex items-center gap-1">
                               {post.likes.length > 0 && (
                                   <>
                                    <div className="bg-blue-500 rounded-full p-0.5"><Heart className="w-2 h-2 text-white fill-current" /></div>
                                    <span>{post.likes.length}</span>
                                   </>
                               )}
                           </div>
                           <div>
                               {post.comments.length > 0 && <span>{post.comments.length} comments</span>}
                           </div>
                      </div>

                      {/* Actions */}
                      <div className="px-2 py-1 flex items-center gap-1">
                          <button 
                            onClick={() => handleLike(post.id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${isLiked ? 'text-red-500' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                          >
                              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                              Like
                          </button>
                          <button 
                            onClick={() => setReplyingTo(replyingTo === post.id ? null : post.id)}
                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          >
                              <MessageCircle className="w-5 h-5" />
                              Comment
                          </button>
                      </div>

                      {/* Comments Section */}
                      {(post.comments.length > 0 || replyingTo === post.id) && (
                          <div className="bg-slate-50 dark:bg-slate-900/30 p-4 space-y-4 border-t border-slate-100 dark:border-slate-700">
                              {post.comments.map(comment => (
                                  <div key={comment.id} className="flex gap-2">
                                      <img src={comment.authorAvatar} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600" alt={comment.authorName} />
                                      <div className="flex-1">
                                          <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-2xl rounded-tl-none inline-block">
                                              <p className="text-xs font-bold text-slate-900 dark:text-white mb-0.5">{comment.authorName}</p>
                                              <p className="text-sm text-slate-800 dark:text-slate-200">{renderContentWithTags(comment.content)}</p>
                                          </div>
                                          <div className="text-[10px] text-slate-500 dark:text-slate-400 ml-2 mt-1 flex gap-3">
                                              <span>{comment.timestamp}</span>
                                              <button className="font-bold hover:underline">Like</button>
                                              <button className="font-bold hover:underline">Reply</button>
                                          </div>
                                      </div>
                                  </div>
                              ))}

                              {/* Reply Input */}
                              {replyingTo === post.id && (
                                  <div className="flex gap-2 mt-4 animate-in fade-in">
                                      <img src={user.avatar} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600" alt="Me" />
                                      <div className="flex-1 relative">
                                          <input 
                                            type="text"
                                            value={replyContent}
                                            onChange={e => setReplyContent(e.target.value)}
                                            placeholder="Write a comment..."
                                            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-2 px-4 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700"
                                            onKeyDown={e => e.key === 'Enter' && handleReplySubmit(post.id)}
                                            autoFocus
                                          />
                                          <button 
                                            onClick={() => handleReplySubmit(post.id)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                                            disabled={!replyContent.trim()}
                                          >
                                              <Send className="w-4 h-4" />
                                          </button>
                                      </div>
                                  </div>
                              )}
                          </div>
                      )}
                  </div>
              )
          })}
          {posts.length === 0 && (
              <div className="text-center py-10 text-slate-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No discussions yet. Be the first to post!</p>
              </div>
          )}
      </div>

    </div>
  );
};