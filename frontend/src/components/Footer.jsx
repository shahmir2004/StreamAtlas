import './Footer.css';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-social">
          <a href="#" aria-label="Facebook"><FaFacebook /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="YouTube"><FaYoutube /></a>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div className="footer-column">
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Accessibility</a>
          </div>
          <div className="footer-column">
            <a href="#">Terms of Use</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Preferences</a>
          </div>
          <div className="footer-column">
            <a href="#">Gift Cards</a>
            <a href="#">Corporate Info</a>
            <a href="#">Legal Notices</a>
          </div>
        </div>

        <p className="footer-copyright">
          © 2025 StreamFlix. All rights reserved.
        </p>
        <p className="footer-disclaimer">
          This is a demo project for educational purposes only.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
