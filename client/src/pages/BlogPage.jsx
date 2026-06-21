import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Calendar, Tag } from 'lucide-react';
import axios from 'axios';
import Breadcrumb from '../components/Breadcrumb';
import FeaturesBar from '../components/FeaturesBar';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, catsRes, recentRes] = await Promise.all([
          axios.get(`/api/blogs?page=${page}`),
          axios.get('/api/blogs/categories'),
          axios.get('/api/blogs/recent')
        ]);
        setBlogs(blogsRes.data.blogs);
        setPages(blogsRes.data.pages);
        setCategories(catsRes.data);
        setRecentPosts(recentRes.data);
        setLoading(false);
      } catch (error) {
        // Fallback data
        setBlogs([
          {
            _id: '1',
            title: 'Going all-in with millennial design',
            excerpt: 'Explore the latest trends in millennial design and how to incorporate them into your home.',
            content: 'Lorem ipsum dolor sit amet...',
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
            author: 'Admin',
            category: 'Wood',
            createdAt: '2022-10-14T00:00:00Z'
          },
          {
            _id: '2',
            title: 'Exploring new ways of decorating',
            excerpt: 'Discover innovative decorating techniques that transform your living space.',
            content: 'Lorem ipsum dolor sit amet...',
            image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800',
            author: 'Admin',
            category: 'Handmade',
            createdAt: '2022-10-14T00:00:00Z'
          },
          {
            _id: '3',
            title: 'Handmade pieces that took time to make',
            excerpt: 'Appreciate the craftsmanship behind handmade furniture pieces.',
            content: 'Lorem ipsum dolor sit amet...',
            image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
            author: 'Admin',
            category: 'Wood',
            createdAt: '2022-10-14T00:00:00Z'
          }
        ]);
        setCategories([
          { _id: 'Crafts', count: 2 },
          { _id: 'Design', count: 8 },
          { _id: 'Handmade', count: 7 },
          { _id: 'Interior', count: 1 },
          { _id: 'Wood', count: 6 }
        ]);
        setRecentPosts([]);
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  if (loading) return <div className="container-custom py-20 text-center">Loading...</div>;

  return (
    <div>
      <div className="relative h-64 bg-gray-light">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400"
          alt="Blog"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-2">Blog</h1>
          <Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Blog' }]} />
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Blog Posts */}
            <div className="lg:col-span-2 space-y-12">
              {blogs.map((blog) => (
                <article key={blog._id}>
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full aspect-video object-cover rounded-lg mb-6"
                  />
                  <div className="flex items-center gap-6 text-sm text-gray mb-4">
                    <span className="flex items-center gap-2">
                      <User size={16} /> {blog.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar size={16} /> {new Date(blog.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-2">
                      <Tag size={16} /> {blog.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
                  <p className="text-gray-dark mb-4 leading-relaxed">{blog.excerpt}</p>
                  <Link
                    to={`/blog/${blog._id}`}
                    className="text-dark font-medium border-b-2 border-dark pb-1 hover:text-primary hover:border-primary transition-colors"
                  >
                    Read more
                  </Link>
                </article>
              ))}

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex justify-center gap-2 pt-8">
                  {[...Array(pages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        page === i + 1 ? 'bg-primary text-white' : 'bg-secondary-light'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  {page < pages && (
                    <button
                      onClick={() => setPage(page + 1)}
                      className="px-4 h-10 rounded-lg bg-secondary-light"
                    >
                      Next
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full border rounded-lg px-4 py-3 pr-12 focus:border-primary focus:outline-none"
                />
                <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray" />
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div key={cat._id} className="flex justify-between items-center">
                      <span className="text-gray-dark">{cat._id}</span>
                      <span className="text-gray">{cat.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Posts */}
              <div>
                <h3 className="text-xl font-bold mb-4">Recent Posts</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <Link key={post._id} to={`/blog/${post._id}`} className="flex gap-4 group">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div>
                        <h4 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray mt-1">
                          {new Date(post.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturesBar />
    </div>
  );
};

export default BlogPage;