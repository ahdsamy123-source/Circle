
import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";

import {
  Avatar,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";

import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/authContext";

export default function Navbar() {
  const navigate = useNavigate();

  const { isAuthenticated, user, Logout } = useContext(AuthContext);

  return (
    <HeroUiNavbar shouldHideOnScroll>
      {/* Logo */}
      <NavbarBrand>
        <p className="font-bold text-inherit">
          <Link to="/">Circle</Link>
        </p>
      </NavbarBrand>

      {/* Feed and Profile in the center */}
      <NavbarContent
        className="flex gap-6"
        justify="center"
      >
        <NavbarItem>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-primary font-bold"
                : "text-gray-600"
            }
          >
            Feed
          </NavLink>
        </NavbarItem>

        <NavbarItem>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive
                ? "text-primary font-bold"
                : "text-gray-600"
            }
          >
            Profile
          </NavLink>
        </NavbarItem>
      </NavbarContent>

      {/* Right Side */}
      <NavbarContent justify="end">
        {isAuthenticated ? (
          user && (
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform cursor-pointer"
                  color="secondary"
                  name={user.name}
                  size="sm"
                  src={user.photo}
                />
              </DropdownTrigger>

              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem
                  key="profile"
                  className="h-14 gap-2"
                  textValue="Account Information"
                >
                  <p className="font-semibold">
                    {user.name}
                  </p>
                  <p className="text-sm text-default-500">
                    {user.email}
                  </p>
                </DropdownItem>

                <DropdownItem
                  key="logout"
                  color="danger"
                  onPress={() => {
                    Logout();
                    navigate("/auth/signin");
                  }}
                >
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )
        ) : (
          <>
            <NavbarItem>
              <Link to="/auth/signin">Sign In</Link>
            </NavbarItem>

            <NavbarItem>
              <Link to="/auth/signup">Sign Up</Link>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroUiNavbar>
  );
}
