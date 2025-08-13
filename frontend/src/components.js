import React, { useState } from 'react';

// Header Component
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-black text-white fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-xl font-bold">
              <span className="text-white">VDIGTECH</span>
              <span className="text-green-400">.COM</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-green-400 transition-colors border-b-2 border-green-400 pb-1">Home</a>
            <a href="#about" className="text-gray-300 hover:text-green-400 transition-colors">About</a>
            <a href="#services" className="text-gray-300 hover:text-green-400 transition-colors">Services</a>
            <a href="#products" className="text-gray-300 hover:text-green-400 transition-colors">Products</a>
            <a href="#contact" className="text-gray-300 hover:text-green-400 transition-colors">Contact Us</a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-green-400 text-black px-6 py-2 rounded-md font-semibold hover:bg-green-500 transition-colors">
              Let's Talk ↑
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-green-400"
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path fillRule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"/>
                ) : (
                  <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"/>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-900">
              <a href="#home" className="text-white block px-3 py-2 text-base font-medium">Home</a>
              <a href="#about" className="text-gray-300 hover:text-green-400 block px-3 py-2 text-base font-medium">About</a>
              <a href="#services" className="text-gray-300 hover:text-green-400 block px-3 py-2 text-base font-medium">Services</a>
              <a href="#products" className="text-gray-300 hover:text-green-400 block px-3 py-2 text-base font-medium">Products</a>
              <a href="#contact" className="text-gray-300 hover:text-green-400 block px-3 py-2 text-base font-medium">Contact Us</a>
              <button className="bg-green-400 text-black px-6 py-2 rounded-md font-semibold mx-3 mt-2">
                Let's Talk ↑
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Section Component
export const HeroSection = () => {
  return (
    <section id="home" className="bg-black text-white min-h-screen flex items-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          {/* Grid pattern */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Best
              <br />
              <span className="relative">
                Place for Creative
                {/* Decorative green arc */}
                <div className="absolute -top-4 -right-8 w-24 h-24">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-green-400">
                    <path d="M20,50 Q50,20 80,50" stroke="currentColor" strokeWidth="8" fill="none"/>
                  </svg>
                </div>
              </span>
              <br />
              Digital Solutions
            </h1>
            
            <p className="text-lg text-gray-300 max-w-lg">
              Unlock the Power of Web Presence with our Professional Website Designing Service! Elevate Your Online Presence with Stunning Website Designs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition-all">
                GET STARTED →
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition-all">
                SEE PRICING →
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMHRlYW18ZW58MHx8fHRlYWx8MTc1NTA3MzUzNnww&ixlib=rb-4.1.0&q=85"
              alt="Professional business team collaboration"
              className="rounded-lg shadow-2xl"
            />
            
            {/* Floating "Explore More" button */}
            <div className="absolute -bottom-6 -right-6">
              <button className="bg-green-400 text-black p-4 rounded-full shadow-lg hover:bg-green-500 transition-all hover:scale-105">
                <div className="text-sm font-semibold">
                  ↑ Explore<br />More
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

// Stats Section Component
export const StatsSection = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Stats Card */}
          <div className="relative">
            <div className="bg-green-400 rounded-2xl p-8 text-black relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <defs>
                    <pattern id="statsPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="10" cy="10" r="1" fill="currentColor"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#statsPattern)"/>
                </svg>
              </div>
              
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <img 
                    src="https://images.pexels.com/photos/3727463/pexels-photo-3727463.jpeg"
                    alt="Successful business celebration"
                    className="w-32 h-32 object-cover rounded-full mb-4"
                  />
                </div>
                <div className="text-right space-y-6">
                  <div>
                    <div className="text-4xl font-bold">85</div>
                    <div className="text-sm font-semibold">PROJECTS</div>
                    <hr className="border-black border-2 w-16 ml-auto my-2"/>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">36</div>
                    <div className="text-sm font-semibold">CLIENTS</div>
                    <hr className="border-black border-2 w-16 ml-auto my-2"/>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">11</div>
                    <div className="text-sm font-semibold">EXPERTS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Presence Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Establish Your Business's Online Presence 📊
            </h2>
            <hr className="border-green-400 border-2 w-24"/>
            <p className="text-gray-300 text-lg leading-relaxed">
              Improve your business website's online presence with the unique integration of digital marketing features. Show up your online strength to achieve your virtual goal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section Component
export const ServicesSection = () => {
  const services = [
    {
      title: "Website Development",
      description: "Crafting professional websites tailored to your business needs.",
      icon: "🌐"
    },
    {
      title: "App Development", 
      description: "Designing and developing mobile applications to engage your audience.",
      icon: "📱"
    },
    {
      title: "Website Maintenance",
      description: "Ensuring your website remains updated and functions smoothly.",
      icon: "⚙️"
    },
    {
      title: "Digital Marketing",
      description: "Implementing strategies to boost your online visibility and drive traffic.",
      icon: "📈"
    },
    {
      title: "Graphic Design",
      description: "Creating visually appealing designs to represent your brand effectively.",
      icon: "🎨"
    },
    {
      title: "Domain & Hosting",
      description: "Providing reliable domain registration and hosting services.",
      icon: "🔗"
    }
  ];

  return (
    <section id="services" className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            We provide comprehensive digital solutions to help your business thrive in the digital world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-900 p-8 rounded-lg hover:bg-gray-800 transition-colors group">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-green-400">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
              <div className="mt-6">
                <button className="text-green-400 hover:text-green-300 font-semibold">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Nonprofit Section Component
export const NonprofitSection = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">Digital Services for Nonprofits</h2>
          <p className="text-gray-300 text-lg max-w-4xl mx-auto mb-4">
            In collaboration with <span className="text-green-400 font-semibold">Childlife Preserve Shishur Sevay</span>, we believe that every nonprofit—no matter how small or under-resourced—deserves a strong digital presence to amplify their mission and connect with the world.
          </p>
          <p className="text-gray-300 text-lg max-w-4xl mx-auto">
            Through our <span className="text-green-400 font-semibold">Digital Services for Nonprofits</span> initiative, we provide <span className="text-green-400 font-semibold">free website support, digital tools, and strategic guidance</span> to grassroots organizations working for social impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* What We Offer */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🎯</span>
              <h3 className="text-2xl font-bold text-green-400">What We Offer:</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>
                  <span className="font-semibold">Website Design & Hosting</span> – A professional online home to share your work.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>
                  <span className="font-semibold">Custom Domain & Email Setup</span> – Build trust with branded communication tools.
                </div>
              </div>  
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>
                  <span className="font-semibold">Basic SEO & Social Media Guidance</span> – Reach your audience more effectively.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>
                  <span className="font-semibold">Digital Literacy Support</span> – Training so your team can manage and grow online.
                </div>
              </div>
            </div>
          </div>

          {/* Who This Is For */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🤝</span>
              <h3 className="text-2xl font-bold text-green-400">Who This Is For:</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>New and small nonprofits without digital infrastructure</div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>Rural and community-based organizations needing visibility</div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400 mt-1">•</span>
                <div>Volunteer-led or cause-based groups working on limited resources</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-xl font-bold">
              <span className="text-white">VDIGTECH</span>
              <span className="text-green-400">.COM</span>
            </div>
            <p className="text-gray-400">
              Your trusted partner for comprehensive digital solutions and creative web development.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-400">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Website Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">App Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Graphic Design</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-400">Products</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Google Workspace</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Azure & AWS</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Canva Pro</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">RDP Solutions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-green-400">Contact</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">Support</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors">About Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 VDigTech.com. All rights reserved. | Built with ❤️ for digital innovation
          </p>
        </div>
      </div>
    </footer>
  );
};