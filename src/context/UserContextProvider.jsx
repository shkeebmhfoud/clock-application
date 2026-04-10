import { assets } from "../assets/assets";
import { UserContext } from "./UserContext";
import React, { useEffect, useState } from "react";

export const UserContextProvider = ({ children }) => {
  const [isDay, setIsDay] = useState(true);
  const [assetsState, setAssetsState] = useState({});
  const [background, setBackground] = useState({
    tablet: "",
    desktop: "",
    mobile: "",
  });

  const toggleDayNight = () => {
    setIsDay(!isDay);
    document.documentElement.classList.toggle("dark", !isDay);
  };

  useEffect(() => {
    if (isDay) {
      setBackground({
        tablet: assets.bg_tablet_day,
        desktop: assets.bg_desktop_day,
        mobile: assets.bg_mobile_day,
      });
    } else {
      setBackground({
        tablet: assets.bg_tablet_night,
        desktop: assets.bg_desktop_night,
        mobile: assets.bg_mobile_night,
      });
    }
  }, [isDay]);

  useEffect(() => {
    setAssetsState(assets);
  }, []);

  return (
    <UserContext.Provider
      value={{ isDay, assetsState, toggleDayNight, background }}
    >
      {children}
    </UserContext.Provider>
  );
};
