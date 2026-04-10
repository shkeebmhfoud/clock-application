import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "./context/UserContext";
import { getLocation } from "./services/location.service";
import { getQuote } from "./services/quote.service";
import { getTimezone } from "./services/timezone.service";
import { RefreshCcw } from "lucide-react";

const App = () => {
  const { assetsState, isDay, toggleDayNight, background } =
    useContext(UserContext);

  const [quoteInfo, setQuoteInfo] = useState({ text: "", author: "" });
  const [timezoneInfo, setTimezoneInfo] = useState({});
  const [locationInfo, setLocationInfo] = useState({});
  const [currentTime, setCurrentTime] = useState("");
  const [showMore, setShowMore] = useState(false);
  const [greet, setGreet] = useState("MORNING");
  const [secends, setSecends] = useState(0);
  const [currentPosition, setCurrentPosition] = useState({ lat: 0, lon: 0 });

  useEffect(() => {
    let isAlive = true;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          if (isAlive) {
            setCurrentPosition({
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            });
          }
        },
        (error) => {
          console.error("Error getting geolocation:", error);
        },
        { enableHighAccuracy: true, timeout: 100000, maximumAge: 0 },
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
    }

    return () => {
      isAlive = false;
    };
  }, []);

  useEffect(() => {
    let interval;

    if (currentPosition.lat && currentPosition.lon) {
      getQuote()
        .then((quote) => {
          setQuoteInfo(quote);
          console.log(quote);
        })
        .catch((err) => console.log(err));
      getTimezone()
        .then((timezone) => {
          setTimezoneInfo(timezone);
          console.log(timezone);
        })
        .catch((err) => console.log(err));
      getLocation({
        ...currentPosition,
        format: "json",
        "accept-language": "en",
      })
        .then((location) => {
          setLocationInfo(location);
          console.log(location);
        })
        .catch((err) => console.log(err));
      interval = setInterval(() => {
        const now = new Date();
        const hour = now.getHours();
        const minute = now.getMinutes();

        if (hour >= 5 && hour < 12) {
          setGreet("MORNING");
        } else if (hour >= 12 && hour < 18) {
          setGreet("AFTERNOON");
        } else {
          setGreet("EVENING");
        }

        if (hour >= 0 && hour < 6) {
          if (isDay) toggleDayNight();
        } else if (hour >= 6 && hour < 18) {
          if (!isDay) toggleDayNight();
        } else {
          if (isDay) toggleDayNight();
        }

        setCurrentTime(
          `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`,
        );
        setSecends(now.getSeconds());
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [currentPosition, toggleDayNight, isDay]);

  const refreshQuote = async () => {
    getQuote().then((quote) => setQuoteInfo(quote));
  };

  return (
    <div className="w-full h-[100vh] relative isolate">
      <img
        src={background.desktop}
        className="h-[100vh] w-full hidden lg:block absolute top-0 left-0 -z-10"
        alt=""
      />
      <img
        src={background.tablet}
        className="h-[100vh] w-full hidden sm:block lg:hidden absolute top-0 left-0 -z-10"
        alt=""
      />
      <img
        src={background.mobile}
        className="h-[100vh] w-full sm:hidden absolute top-0 left-0 -z-10"
        alt=""
      />

      <div className={`w-full h-full overflow-hidden bg-black/40`}>
        {/* Upper Section */}
        <div
          className={`w-full ${showMore ? "h-1/2" : "h-full"} flex flex-col ${showMore ? "justify-center" : "justify-between"} trans-container px-5 py-3 md:px-16 md:py-8`}
        >
          {!showMore && (
            <div className="flex gap-2">
              <div>
                <p className="text-xs text-gray-300 mb-3 w-[200px] md:w-[300px] text-wrap">
                  {quoteInfo.text}
                </p>
                <p className="text-sm text-gray-200 font-semibold">
                  {quoteInfo.author}
                </p>
              </div>

              <button onClick={refreshQuote}>
                <RefreshCcw className="w-3 h-3 text-gray-300/70 hover:text-gray-300" />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center py-3">
            <div>
              <p className="text-xs text-gray-300 tracking-widest flex gap-2 items-center mb-3">
                <img
                  src={isDay ? assetsState.icon_sun : assetsState.icon_moon}
                  className="w-4 h-4"
                  alt=""
                />
                GOOD {greet} , IT'S CURRENTLY
              </p>
              <p className="text-6xl md:text-9xl font-bold text-gray-100">
                {currentTime}{" "}
                <span className="text-sm">
                  {secends?.toString()?.padStart(2, "0")}s
                </span>
              </p>
              <p className="text-sm md:text-md text-gray-200 mt-5 tracking-widest uppercase">
                IN {locationInfo.city}, {locationInfo.country} (
                {locationInfo?.countryCode?.toUpperCase()})
              </p>
            </div>

            <button
              onClick={() => setShowMore((prev) => !prev)}
              className="flex items-center justify-around gap-1 self-end bg-gray-100 w-[100px] px-3 py-2 rounded-full text-xs md:text-sm font-bold text-gray-800 hover:bg-gray-200"
            >
              {showMore ? "LESS" : "MORE"}
              <img
                className={`w-4 h-4 md:w-5 md:h-5 ${showMore ? "rotate-180" : ""} transition-transform duration-300`}
                src={assetsState.icon_arrow}
                alt=""
              />
            </button>
          </div>
        </div>

        {/* Lower Section */}
        <div className="w-full h-1/2 overflow-y-auto bg-gray-300/90 grid md:grid-cols-2 align-center px-5 py-3 md:px-20 md:py-10 gap-5">
          <div className="flex flex-col gap-3">
            <p className="text-xs text-gray-500 tracking-widest">
              CURRENT TIMEZONE
            </p>
            <p className="text-4xl text-gray-800 font-bold">
              {timezoneInfo.timezone}
            </p>
          </div>

          <div className="flex flex-col gap-3 mt-5 md:mt-0">
            <p className="text-xs text-gray-500 tracking-widest">
              DAY OF THE YEAR
            </p>
            <p className="text-4xl text-gray-800 font-bold">
              {timezoneInfo.dayOfYear}
            </p>
          </div>

          <div className="flex flex-col gap-3 mt-5">
            <p className="text-xs text-gray-500 tracking-widest">
              DAY OF THE WEEK
            </p>
            <p className="text-4xl text-gray-800 font-bold">
              {timezoneInfo.dayOfWeek}
            </p>
          </div>

          <div className="flex flex-col gap-3 mt-5">
            <p className="text-xs text-gray-500 tracking-widest">WEEK NUMBER</p>
            <p className="text-4xl text-gray-800 font-bold">
              {timezoneInfo.weekNumber}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
