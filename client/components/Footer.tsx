import { Link } from 'react-router-dom';
import { Globe, Heart, Twitter, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Sparkles, Target, Users, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  Platform: [
    { name: 'Explore Contributions', href: '/explore' },
    { name: 'Upload Content', href: '/upload' },
    { name: 'Community', href: '/community' },
    { name: 'Success Stories', href: '/stories' },
  ],
  SDGs: [
    { name: 'About the Goals', href: '/sdgs' },
    { name: 'Progress Tracker', href: '/progress' },
    { name: 'Resources', href: '/resources' },
    { name: 'Impact Reports', href: '/reports' },
  ],
  Support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Guidelines', href: '/guidelines' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Content Policy', href: '/content-policy' },
    { name: 'Copyright', href: '/copyright' },
  ],
};

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:bg-blue-500' },
  { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:bg-blue-600' },
  { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:bg-pink-500' },
  { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:bg-blue-700' },
];

const sdgHighlights = [
  { icon: Target, label: 'Global Goals', value: '17' },
  { icon: Users, label: 'Students', value: '10K+' },
  { icon: Award, label: 'Projects', value: '25K+' },
  { icon: TrendingUp, label: 'Impact', value: '150+' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2" fill="currentColor" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-pattern)"/>
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Top Banner */}
        <div className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-4 gap-6">
              {sdgHighlights.map((item, index) => (
                <div 
                  key={index}
                  className="text-center group hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{item.value}</div>
                  <div className="text-sm text-gray-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <Link to="/" className="flex items-center gap-4 mb-6 group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-2xl">
                  <Globe className="w-9 h-9 text-white" />
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    SDG Impact
                  </div>
                  <div className="text-sm text-gray-400">Student Platform</div>
                </div>
              </Link>
              
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
                Empowering students worldwide to contribute meaningfully to the UN's 17 Sustainable Development Goals through creative content and community collaboration.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3 mb-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color} hover:text-white border border-white/20`}
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Stay Updated</h3>
                </div>
                <p className="text-gray-300 mb-4 text-sm">
                  Get the latest SDG initiatives, featured contributions, and platform news.
                </p>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-400 rounded-2xl focus:bg-white/20 focus:border-purple-400"
                  />
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-2xl px-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-4 gap-8">
                {Object.entries(footerLinks).map(([category, links]) => (
                  <div key={category}>
                    <h3 className="text-xl font-bold text-white mb-6 relative">
                      {category}
                      <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                    </h3>
                    <ul className="space-y-3">
                      {links.map((link) => (
                        <li key={link.name}>
                          <Link
                            to={link.href}
                            className="text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                          >
                            <span className="w-2 h-2 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3 text-gray-300">
                <span>© 2024 SDG Impact Platform. Made with</span>
                <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" />
                <span>for a sustainable future.</span>
              </div>
              
              <div className="flex items-center gap-8 text-sm text-gray-400">
                <div className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                  <MapPin className="w-4 h-4" />
                  Global Platform
                </div>
                <div className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                  <Mail className="w-4 h-4" />
                  hello@sdgimpact.org
                </div>
                <div className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                  <Phone className="w-4 h-4" />
                  24/7 Support
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
