import React from 'react';
import Link from 'next/link';

import 
  { 
    FaFacebookF, FaTwitter, FaInstagram, 
    FaYoutube, FaSnapchat, FaTiktok, FaPinterest, 
    FaFacebook,
  } 
    from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";    
import FooterLinks from './ui/FooterLinks';

const Footer: React.FC = () => {
  return (
    <footer className="text-black py-10 text-sm 
    font-light min-h-fit uppercase tracking-widest
    px-4 
    md:px-8">

      <div className="font-bold w-full text-center tracking-wider py-28 
        border-t border-zinc-700"
      >
        <h2 className="text-4xl mb-1">Steve M<span className="lowercase">c</span>Queen</h2>
        <h3 className="text-xs">Eyewear</h3>
      </div>   
      <FooterLinks />
      <div className="mt-10 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} Steve McQueen Eyewear <br/>ReImagined by <br/>Richartistique
      </div>
    </footer>
  );
};

export default Footer;