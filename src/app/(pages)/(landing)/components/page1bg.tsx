import styles from "@/components/styles/BackgroundOverlay.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "@/../../public/wallpaper1.png";

const HeaderWithBackground = () => {
  return (
    <header>
      {/* Right: Links or Buttons */}
      <div className="flex space-x-6">
        <Link href="/about" className="text-white font-bold">
          About
        </Link>
        <Link href="/contact" className="text-white font-bold">
          Contact
        </Link>
      </div>
    </header>
  );
};

export default HeaderWithBackground;
