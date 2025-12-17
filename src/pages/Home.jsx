import { useState } from 'react';
import { Play, Menu, X, Mail, Phone, MapPin, Instagram, Youtube, Facebook } from 'lucide-react';

export default function ProRollsStudio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const videos = [
    {
      id: 1,
      title: "Corporate Branding",
      thumbnail: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Corporate"
    },
    {
      id: 2,
      title: "Product Showcase",
      thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Commercial"
    },
    {
      id: 3,
      title: "Event Highlights",
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Event"
    },
    {
      id: 4,
      title: "Social Media Campaign",
      thumbnail: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Social"
    },
    {
      id: 5,
      title: "Documentary Style",
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Documentary"
    },
    {
      id: 6,
      title: "Music Video",
      thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=450&fit=crop",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      category: "Music"
    }
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:your.email@prorollsstudio.com?subject=${subject}&body=${body}`;
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-lg z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6" fill="white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ProRolls Studio
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-purple-400 transition">Home</button>
              <button onClick={() => scrollToSection('portfolio')} className="hover:text-purple-400 transition">Portfolio</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-purple-400 transition">About</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-purple-400 transition">Contact</button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 hover:text-purple-400 transition">Home</button>
              <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left py-2 hover:text-purple-400 transition">Portfolio</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 hover:text-purple-400 transition">About</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 hover:text-purple-400 transition">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
            Crafting Visual Stories
          </h1>
          <p className="text-xl sm:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Professional video editing that transforms your vision into captivating cinematic experiences
          </p>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-full transition transform hover:scale-105 shadow-lg shadow-purple-500/50"
          >
            View Our Work
          </button>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">Our Portfolio</h2>
          <p className="text-center text-slate-400 mb-16 text-lg">Explore our latest video editing projects</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <a
                key={video.id}
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-slate-800 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-purple-500/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Play className="w-8 h-8" fill="white" />
                    </div>
                  </div>
                  <span className="absolute top-4 right-4 bg-purple-500/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                    {video.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition">{video.title}</h3>
                  <p className="text-slate-400 text-sm">Click to watch on YouTube</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-8">About ProRolls Studio</h2>
          <div className="bg-slate-800/50 rounded-3xl p-8 sm:p-12 border border-slate-700 backdrop-blur-sm">
            <p className="text-lg sm:text-xl text-slate-300 mb-6 leading-relaxed">
              At ProRolls Studio, we believe that every frame tells a story. With years of experience in professional video editing, we transform raw footage into compelling narratives that captivate audiences and elevate brands.
            </p>
            <p className="text-lg sm:text-xl text-slate-300 mb-6 leading-relaxed">
              Our team of creative professionals specializes in corporate videos, commercials, music videos, documentaries, and social media content. We combine cutting-edge technology with artistic vision to deliver exceptional results that exceed expectations.
            </p>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              Whether you're a startup looking to make an impact or an established brand seeking to refresh your content, we're here to bring your vision to life with precision, creativity, and passion.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-700">
                <div className="text-4xl font-bold text-purple-400 mb-2">500+</div>
                <div className="text-slate-400">Projects Completed</div>
              </div>
              <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-700">
                <div className="text-4xl font-bold text-pink-400 mb-2">200+</div>
                <div className="text-slate-400">Happy Clients</div>
              </div>
              <div className="text-center p-6 bg-slate-900/50 rounded-xl border border-slate-700">
                <div className="text-4xl font-bold text-purple-400 mb-2">50+</div>
                <div className="text-slate-400">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-center text-slate-400 mb-12 text-lg">Let's create something amazing together</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-slate-800/50 rounded-3xl p-8 border border-slate-700 backdrop-blur-sm">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Your Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows="5"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-purple-500 transition resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 rounded-lg transition transform hover:scale-105 shadow-lg shadow-purple-500/50"
                >
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-slate-800/50 rounded-3xl p-8 border border-slate-700 backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-slate-400">contact@prorollsstudio.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-slate-400">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-slate-400">123 Creative Avenue, Los Angeles, CA 90028</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-3xl p-8 border border-slate-700 backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center hover:bg-purple-500 transition transform hover:scale-110">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center hover:bg-purple-500 transition transform hover:scale-110">
                    <Youtube className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-slate-900/50 rounded-lg flex items-center justify-center hover:bg-purple-500 transition transform hover:scale-110">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6" fill="white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ProRolls Studio
              </span>
            </div>
            
            <div className="text-slate-400 text-center md:text-right">
              <p>&copy; 2024 ProRolls Studio. All rights reserved.</p>
              <p className="text-sm mt-1">Crafting visual excellence, one frame at a time.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}