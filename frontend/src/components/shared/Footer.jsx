import React from "react";
import { Link } from "react-router-dom";
import { Globe, Mail, Phone, Send } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-16">
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Logo & About */}
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            Job<span className="text-blue-500">Portal</span>
                        </h2>
                        <p className="mt-4 text-sm text-gray-400">
                            Find your dream job, connect with top companies, and build your
                            career with ease.
                        </p>
                    </div>

                    {/* Job Seekers */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                            Job Seekers
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/jobs" className="hover:text-blue-400">
                                    Browse Jobs
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="hover:text-blue-400">
                                    My Profile
                                </Link>
                            </li>
                            <li>
                                <Link to="/saved-jobs" className="hover:text-blue-400">
                                    Saved Jobs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Employers */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                            Employers
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/admin/companies" className="hover:text-blue-400">
                                    Post a Job
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/jobs" className="hover:text-blue-400">
                                    Manage Jobs
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/applicants" className="hover:text-blue-400">
                                    View Applicants
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">
                            Contact
                        </h3>

                        <p>Email: support@jobportal.com</p>
                        <p className="mt-2">Phone: +91 98765 43210</p>

                        <div className="flex gap-4 mt-5">
                            <a href="#" className="hover:text-blue-400">
                                <Globe size={20} />
                            </a>

                            <a href="#" className="hover:text-blue-400">
                                <Mail size={20} />
                            </a>

                            <a href="#" className="hover:text-blue-400">
                                <Phone size={20} />
                            </a>

                            <a href="#" className="hover:text-blue-400">
                                <Send size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>
                        © {new Date().getFullYear()} JobPortal. All rights reserved.
                    </p>

                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-blue-400">
                            Privacy Policy
                        </Link>

                        <Link to="/terms" className="hover:text-blue-400">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;