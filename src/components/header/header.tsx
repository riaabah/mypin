"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "@/components/styles/NavLink.module.css";
import { useOnScroll } from "@/hooks";
import { cn } from "@/lib/utils";
import logo from "../../../public/logo.png";

const Header = () => {
  const isScrolled = useOnScroll();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-25 w-full bg-white",
        isScrolled
          ? "shadow-sm backdrop-blur-[10px] duration-300 ease-in-out"
          : ""
      )}
    >
      <div className="flex h-full items-center justify-between px-5">
        {/* Left side: Logo + Explore */}
        <div className="flex items-center space-x-4">
          <Link href="/">
            <Image src={logo} alt="Logo" width={128} height={36} />
          </Link>
          <div className="flex flex-row items-center space-x-2">
            <span
              className="font-bold"
              style={{
                fontFamily: "Segoe UI, sans-serif",
                fontSize: "22px",
                lineHeight: "24px",
              }}
            >
              Explore
            </span>
          </div>
        </div>

        {/* Right side: Links + Buttons */}
        <div className="flex items-center space-x-6">
          {/* Links using NavLink module */}
          <Link href="/link1" className={styles.navLink}>
            About
          </Link>
          <Link href="/link2" className={styles.navLink}>
            Business
          </Link>
          <Link href="/link3" className={styles.navLink}>
            Create
          </Link>
          <Link href="/link4" className={styles.navLink}>
            News
          </Link>

          {/* Buttons */}
          <button
            className="text-lg font-semibold px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-700"
            style={{ width: "108px", height: "48px" }}
          >
            Log In
          </button>
          <button
            className="text-lg font-semibold px-4 py-2 bg-transparent border border-gray-300 text-gray-700 rounded-full hover:bg-gray-100"
            style={{ width: "108px", height: "48px" }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
