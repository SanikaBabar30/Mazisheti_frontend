import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTelegram } from "@fortawesome/free-brands-svg-icons"; // Social icons
import { faGlobe } from "@fortawesome/free-solid-svg-icons"; // Globe icon
 // Import this


function Footer() {
  return (
    <footer className="bg-emerald-700 text-center py-6 mt-auto">
      <div className="flex justify-center space-x-6 mb-4 text-2xl text-white">
        <p>Connect with us</p>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
          <FontAwesomeIcon icon={faFacebook} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
          <FontAwesomeIcon icon={faInstagram} />
        </a>
        <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">
          <FontAwesomeIcon icon={faTelegram} />
        </a>
        <FontAwesomeIcon icon={faGlobe} className="text-emerald-700 hover:text-green-600 cursor-pointer" />
      </div>
      
    
      
      <p className="text-lg text-white whitespace-pre-line flex justify-center space-x-6 mb-4 ">
        Address: Vishrambag, Sangli,India.<br/>
        📞 Helpline: 1800-123-456
        📧 contact@mazisheti.in

        </p>
    
      <p className="text-sm text-white">© 2025 Mazisheti,Inc. All Rights reserved.</p>
    </footer>
  );
}

export default Footer;
