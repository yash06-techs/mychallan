import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Youtube, Instagram, Twitter } from 'lucide-react';
import { CONTACT_INFO } from '../../utils/staticConstants';
import ContactForm from '../ContactForm';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const year = new Date().getFullYear();
    const [showContact, setShowContact] = useState(false);

    return (
        <>
            <footer className="bg-slate-900 text-white relative z-10 pb-20 md:pb-0 px-2">
                {/* Main Footer Content */}
                <div className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Brand Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-2">MyChallans</h3>
                            <p className="text-sm text-gray-400 mb-6">Managing your traffic challans made simple and secure.</p>
                            <div className="flex items-center gap-4">
                                <a href="https://www.facebook.com/profile.php?id=61590603502474" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300">
                                    <Facebook size={20} />
                                </a>
                                <a href="https://www.youtube.com/@mychallans" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300">
                                    <Youtube size={20} />
                                </a>
                                <a href="https://www.instagram.com/mychallans/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300">
                                    <Instagram size={20} />
                                </a>
                                <a href="https://x.com/mychallans" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-300">
                                    <Twitter size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                                <li><Link to="/how-it-works" className="hover:text-white transition">How It Works</Link></li>
                                {/* <li><a href="#" className="hover:text-white transition">Payment History</a></li> */}
                                {/* <li><a href="#" className="hover:text-white transition">FAQ</a></li> */}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="font-semibold mb-4">Services</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition">Challan Search</Link></li>
                                {/* <li><a href="#" className="hover:text-white transition">Online Payment</a></li> */}
                                <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition">Vehicle Lookup</Link></li>
                                <li>
                                    <button
                                        className="hover:text-white transition bg-transparent border-none outline-none p-0 m-0 text-inherit cursor-pointer"
                                        onClick={() => setShowContact(true)}
                                    >
                                        Support
                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Us */}
                        <div>
                            <h4 className="font-semibold mb-4">Contact Us</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li className="flex items-center gap-2">
                                    <Phone className="text-gray-400" size={18} aria-hidden />
                                    <a href={CONTACT_INFO.supportPhoneHref} className="hover:text-white transition">
                                        {CONTACT_INFO.supportPhone}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Mail className="text-gray-400" size={18} aria-hidden />
                                    <a href={CONTACT_INFO.supportEmailHref} className="hover:text-white transition">
                                        {CONTACT_INFO.supportEmail}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2">
                                    <MapPin className="text-gray-400" size={18} aria-hidden />
                                    <span>{CONTACT_INFO.location}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-700 my-8"></div>

                    {/* Bottom Footer */}
                    <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
                        <p>© {year} MyChallans. All rights reserved.</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <Link to='/privacy-policy' className="hover:text-white transition">Privacy Policy</Link>
                            <span>|</span>
                            <Link to='/return-policy' className="hover:text-white transition">Return Policy</Link>
                            <span>|</span>
                            <Link to='/terms-condition' className="hover:text-white transition">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </footer>
            {showContact && <ContactForm onClose={() => setShowContact(false)} />}
        </>

    )
};

export default Footer;
