import { useState } from 'react';
import './BlogPage.css';

export default function BlogPage() {
    const [filter, setFilter] = useState('all');

    const blogPosts = [
        {
            id: 1,
            title: 'Introducing Project Details: See the Full Picture',
            category: 'Platform Updates',
            date: 'November 30, 2024',
            excerpt: 'We\'ve added comprehensive project details including budget, timeline, team size, and more. Now you can make better-informed decisions about which projects to join.',
            author: 'ProjectMatch Team',
            readTime: '3 min read',
            image: '📊'
        },
        {
            id: 2,
            title: 'Success Story: How Mental Health Chatbot Reached 500K Users',
            category: 'Success Stories',
            date: 'November 25, 2024',
            excerpt: 'Learn how Sarah Chen and her team built an AI-powered mental health support system that\'s helping half a million people worldwide.',
            author: 'Sarah Chen',
            readTime: '5 min read',
            image: '🧠'
        },
        {
            id: 3,
            title: '10 Tips for Writing a Compelling Project Description',
            category: 'Developer Tips',
            date: 'November 20, 2024',
            excerpt: 'Attract the best developers to your project with these proven tips for writing clear, engaging project descriptions that get results.',
            author: 'Marcus Johnson',
            readTime: '4 min read',
            image: '✍️'
        },
        {
            id: 4,
            title: 'New Feature: Developer Profiles with Hourly Rates',
            category: 'Platform Updates',
            date: 'November 15, 2024',
            excerpt: 'Developers can now showcase their experience, specializations, and hourly rates. Find the perfect match for your budget and requirements.',
            author: 'ProjectMatch Team',
            readTime: '2 min read',
            image: '💼'
        },
        {
            id: 5,
            title: 'Building Sustainable Tech: Lessons from Our Community',
            category: 'Success Stories',
            date: 'November 10, 2024',
            excerpt: 'Discover how projects on our platform are tackling climate change, from carbon calculators to sustainable fashion marketplaces.',
            author: 'Elena Rodriguez',
            readTime: '6 min read',
            image: '🌍'
        },
        {
            id: 6,
            title: 'How to Choose the Right Tech Stack for Your Project',
            category: 'Developer Tips',
            date: 'November 5, 2024',
            excerpt: 'A comprehensive guide to selecting technologies that match your project goals, team skills, and long-term maintenance needs.',
            author: 'Alex Turner',
            readTime: '7 min read',
            image: '⚙️'
        }
    ];

    const categories = ['all', 'Platform Updates', 'Success Stories', 'Developer Tips'];

    const filteredPosts = filter === 'all'
        ? blogPosts
        : blogPosts.filter(p => p.category === filter);

    return (
        <div className="blog-page">
            {/* Hero Section */}
            <section className="blog-hero">
                <div className="container">
                    <h1 className="blog-title">Blog & Updates</h1>
                    <p className="blog-subtitle">
                        Stay updated with platform news, success stories, and expert tips from our community
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="blog-filter-section">
                <div className="container">
                    <div className="blog-filter-tabs">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`blog-filter-tab ${filter === cat ? 'active' : ''}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat === 'all' ? 'All Posts' : cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Posts Grid */}
            <section className="blog-posts-section">
                <div className="container">
                    <div className="blog-grid">
                        {filteredPosts.map(post => (
                            <article key={post.id} className="blog-card">
                                <div className="blog-image">{post.image}</div>
                                <div className="blog-content">
                                    <div className="blog-meta">
                                        <span className={`category-badge ${post.category.toLowerCase().replace(' ', '-')}`}>
                                            {post.category}
                                        </span>
                                        <span className="blog-date">{post.date}</span>
                                    </div>
                                    <h2>{post.title}</h2>
                                    <p className="blog-excerpt">{post.excerpt}</p>
                                    <div className="blog-footer">
                                        <div className="blog-author">
                                            <span className="author-avatar">{post.author.charAt(0)}</span>
                                            <span>{post.author}</span>
                                        </div>
                                        <span className="read-time">{post.readTime}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="newsletter-section">
                <div className="container">
                    <div className="newsletter-box">
                        <h2>Stay in the Loop</h2>
                        <p>Subscribe to our newsletter for the latest updates, success stories, and tips</p>
                        <div className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="newsletter-input"
                            />
                            <button className="btn btn-accent">Subscribe</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
