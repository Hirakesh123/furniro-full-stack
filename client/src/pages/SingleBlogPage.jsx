import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Tag, Eye } from 'lucide-react';
import axios from 'axios';
import Breadcrumb from '../components/Breadcrumb';

const SingleBlogPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`/api/blogs/${id}`);
        setBlog(data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) return <div className="container-custom py-20 text-center">Loading...</div>;
  if (!blog) return <div className="container-custom py-20 text-center">Blog not found</div>;

  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold text-white mb-2">{blog.title}</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }, { label: blog.title }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <Link to="/blog" className="flex items-center gap-2 text-gray-dark hover:text-primary mb-8">
            <ArrowLeft size={20} /> Back to Blog
          </Link>

          <div className="flex items-center gap-6 text-sm text-gray mb-8">
            <span className="flex items-center gap-2"><User size={16} /> {blog.author}</span>
            <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(blog.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-2"><Tag size={16} /> {blog.category}</span>
            <span className="flex items-center gap-2"><Eye size={16} /> {blog.views} views</span>
          </div>

          <img src={blog.image} alt={blog.title} className="w-full aspect-video object-cover rounded-lg mb-8" />

          <div className="prose max-w-none">
            <p className="text-lg text-gray-dark leading-relaxed mb-6">{blog.excerpt}</p>
            <div className="text-gray-dark leading-relaxed whitespace-pre-line">{blog.content}</div>
          </div>

          {blog.tags && (
            <div className="mt-8 pt-8 border-t">
              <h3 className="font-semibold mb-4">Tags</h3>
              <div className="flex gap-2">
                {blog.tags.map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-gray-light rounded-full text-sm">{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SingleBlogPage;