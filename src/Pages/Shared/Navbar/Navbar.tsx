import { useContext } from "react";
import { AuthContext } from "../../../Providers/AuthProvider";
import Notification from "../../Home/notification/Notification";
import { Link } from "react-router-dom";
import WhiteButton from "../../../Components/Buttons/WhiteBtn";
import { MobileMenu } from "./MobileMenu";
import { Navigation } from "./Navigation";
import { UserProfile } from "./NavUserProfile";
import { AuthButtons } from "./AuthButtons";

const Navbar: React.FC = () => {
  const { user }: any = useContext(AuthContext);

  return (
    <div
      className="navbar sticky top-0 bg-gradient-to-r from-[#95d3a2] to-[#359fac] shadow-md"
      style={{ zIndex: 1000 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between w-full py-2">
          {/* Mobile Menu + Logo Section */}
          <div className="flex items-center gap-2">
            <MobileMenu>
              <Navigation />
              <div className="ml-5 my-2">
                {/* ResponsiveIconsSection can go here */}
              </div>
              <div className="mt-4">
                <Link to="/user-dashboard/learning">
                  <WhiteButton>Get Started</WhiteButton>
                </Link>
              </div>
            </MobileMenu>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <img
                className="h-12 w-20 md:h-20 md:w-30 object-contain"
                src="https://i.ibb.co/4RJmzQv7/Chat-GPT-Image-Dec-1-2025-12-23-26-PM-removebg-preview.png"
                alt="English Hive Logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden lg:flex flex-1 justify-center">
            <ul className="menu menu-horizontal px-1 text-white">
              <Navigation />
            </ul>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {user && (
              <div className="flex items-center">
                <Notification />
              </div>
            )}

            {user ? <UserProfile /> : <AuthButtons />}

            <div className="hidden lg:flex">
              <Link to="/user-dashboard/learning">
                <WhiteButton>Get Started</WhiteButton>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;