import { useState } from 'react';
import './SupportPage.css';

export default function SupportPage() {
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        {
            question: 'How do I post a project?',
            answer: 'To post a project, log in to your account, navigate to the Projects page, and click the "Post Project" button. Fill in the project details including title, description, required skills, budget, timeline, and team size. Once submitted, your project will be visible to all developers on the platform.'
        },
        {
            question: 'How do developers express interest in my project?',
            answer: 'Developers can browse your project and click the "Express Interest" button. You\'ll receive a notification and can view their profile, skills, and experience. You can then connect with them through our built-in chat system to discuss the project further.'
        },
        {
            question: 'Is the platform free to use?',
            answer: 'Yes! ProjectMatch is completely free for both idea owners and developers. We don\'t charge any fees for posting projects, browsing opportunities, or connecting with collaborators. Our mission is to make innovation accessible to everyone.'
        },
        {
            question: 'How do I find the right developers for my project?',
            answer: 'Use our search and filter features to find developers based on skills, experience level, hourly rates, and availability. Review their profiles, portfolios, and specializations. You can also see which developers have expressed interest in your project.'
        },
        {
            question: 'Can I work on multiple projects simultaneously?',
            answer: 'Absolutely! Developers can work on as many projects as they can manage. We recommend being transparent about your availability and commitment level when expressing interest in projects.'
        },
        {
            question: 'How does the chat system work?',
            answer: 'Once you connect with someone, you can use our real-time chat system to communicate. All conversations are private and secure. You can discuss project details, share files, and coordinate your collaboration directly through the platform.'
        },
        {
            question: 'What if I have a dispute with a collaborator?',
            answer: 'We encourage open communication to resolve any issues. If you need assistance, contact our support team at support@projectmatch.com. We\'re here to help mediate and ensure a positive experience for all users.'
        },
        {
            question: 'How do I update my developer profile?',
            answer: 'Go to your Dashboard and click on "Edit Profile". You can update your bio, skills, experience level, hourly rate, specializations, portfolio links, and availability status. Keep your profile updated to attract the best project opportunities.'
        }
    ];

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="support-page">
            {/* Hero Section */}
            <section className="support-hero">
                <div className="container">
                    <h1 className="support-title">How Can We Help?</h1>
                    <p className="support-subtitle">
                        Find answers to common questions or get in touch with our support team
                    </p>
                </div>
            </section>

            {/* Quick Links */}
            <section className="quick-links-section">
                <div className="container">
                    <div className="quick-links-grid">
                        <div className="quick-link-card">
                            <div className="quick-link-icon">📚</div>
                            <h3>Documentation</h3>
                            <p>Comprehensive guides and tutorials</p>
                        </div>
                        <div className="quick-link-card">
                            <div className="quick-link-icon">💬</div>
                            <h3>Community Forum</h3>
                            <p>Ask questions and share knowledge</p>
                        </div>
                        <div className="quick-link-card">
                            <div className="quick-link-icon">🎥</div>
                            <h3>Video Tutorials</h3>
                            <p>Step-by-step video guides</p>
                        </div>
                        <div className="quick-link-card">
                            <div className="quick-link-icon">📧</div>
                            <h3>Email Support</h3>
                            <p>Get help from our team</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section">
                <div className="container">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <div className="faq-container">
                        {faqs.map((faq, index) => (
                            <div key={index} className={`faq-item ${openFaq === index ? 'open' : ''}`}>
                                <button
                                    className="faq-question"
                                    onClick={() => toggleFaq(index)}
                                >
                                    <span>{faq.question}</span>
                                    <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                                </button>
                                {openFaq === index && (
                                    <div className="faq-answer">
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="contact-section">
                <div className="container">
                    <div className="contact-box">
                        <h2>Still Need Help?</h2>
                        <p>Send us a message and we'll get back to you within 24 hours</p>
                        <form className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Name</label>
                                    <input type="text" className="form-input" placeholder="Your name" />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" className="form-input" placeholder="your@email.com" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <input type="text" className="form-input" placeholder="How can we help?" />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    className="form-textarea"
                                    rows="6"
                                    placeholder="Describe your issue or question..."
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-lg btn-accent">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Support Channels */}
            <section className="channels-section">
                <div className="container">
                    <h2 className="section-title">Other Ways to Reach Us</h2>
                    <div className="channels-grid">
                        <div className="channel-card">
                            <div className="channel-icon">📧</div>
                            <h3>Email</h3>
                            <p>support@projectmatch.com</p>
                            <span className="response-time">Response within 24 hours</span>
                        </div>
                        <div className="channel-card">
                            <div className="channel-icon">💬</div>
                            <h3>Live Chat</h3>
                            <p>Available Mon-Fri, 9AM-5PM EST</p>
                            <button className="btn btn-sm btn-secondary">Start Chat</button>
                        </div>
                        <div className="channel-card">
                            <div className="channel-icon">🐦</div>
                            <h3>Twitter</h3>
                            <p>@ProjectMatch</p>
                            <span className="response-time">Follow for updates</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
