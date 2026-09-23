import React, { useState, useEffect } from "react";
import { COMPANY_INFO } from "../data";
import { Icon } from "./Icons";

export default function BottomLiveBar() {
  const [time, setTime] = useState(new Date());
  const [locationText, setLocationText] = useState("Awoyaya, Ibeju-Lekki, Lagos, Nigeria");
  const [shortLocation, setShortLocation] = useState("Lagos, NG");
  const [locationStatus, setLocationStatus] = useState("loading"); // loading | success | denied | fallback

  // Live ticking clock
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Exact Geolocation request with reverse geocoding
  const requestExactLocation = () => {
    if (!navigator.geolocation) {
      fallbackToTimezone("Geolocation not supported");
      return;
    }

    setLocationStatus("loading");
    setLocationText("Detecting location...");
    setShortLocation("Detecting...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Free, high-accuracy reverse geocoding
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          if (response.ok) {
            const data = await response.json();
            const city = data.city || data.locality || data.principalSubdivision || "Current Location";
            const country = data.countryName || data.countryCode || "";
            const countryCode = data.countryCode || "";
            const finalLocation = country ? `${city}, ${country}` : city;
            setLocationText(finalLocation);
            setShortLocation(countryCode ? `${city}, ${countryCode}` : city);
            setLocationStatus("success");
          } else {
            fallbackToCoords(latitude, longitude);
          }
        } catch (err) {
          fallbackToCoords(latitude, longitude);
        }
      },
      (error) => {
        console.warn("Geolocation permission:", error.message);
        setLocationStatus("denied");
        fallbackToTimezone("Location denied");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const fallbackToCoords = (lat, lon) => {
    setLocationText(`Lat ${lat.toFixed(2)}°, Lon ${lon.toFixed(2)}°`);
    setShortLocation(`${lat.toFixed(1)}°, ${lon.toFixed(1)}°`);
    setLocationStatus("success");
  };

  const fallbackToTimezone = (reason) => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        const readableTz = tz.replace(/_/g, " ").split("/").pop();
        setLocationText(`${reason ? `${reason} • ` : ""}${readableTz}`);
        setShortLocation(readableTz);
      } else {
        setLocationText(reason || "Global Operations");
        setShortLocation("Global");
      }
    } catch {
      setLocationText(reason || "Global Operations");
      setShortLocation("Global");
    }
  };

  useEffect(() => {
    requestExactLocation();
  }, []);

  const fullDate = time.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const shortDate = time.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const formattedTime = time.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const tickerItems = [
    "Connecting Talent with Global Opportunities",
    "PEOPLE | OPPORTUNITIES | GLOBAL IMPACT",
    `London UK WhatsApp Helpline: ${COMPANY_INFO.ukPhoneLabel || COMPANY_INFO.whatsapp}`,
    `Nigeria Lines: +234 913 216 8169 | +234 803 270 4759`,
    `Founder & CEO: Pastor Olorunayo Oke · "Together, We Grow"`,
    `Headquarters: ${COMPANY_INFO.address}`,
    `Official Portal: ${COMPANY_INFO.website} · Together, We Go Further.`,
  ];

  return (
    <div className="bottom-live-bar">
      {/* Status Container */}
      <div className="live-status-container">
        {/* Date */}
        <span className="live-status-item live-date">
          <Icon name="calendar" size={12} color="#10b981" />
          <span className="date-full">{fullDate}</span>
          <span className="date-short">{shortDate}</span>
        </span>

        {/* Live Clock */}
        <span className="live-status-item live-clock">
          <Icon name="clock" size={12} color="#10b981" />
          <span className="clock-time">{formattedTime}</span>
        </span>

        {/* Exact Location */}
        <button
          onClick={requestExactLocation}
          title="Click to refresh location"
          className="live-status-item live-location-btn"
        >
          <Icon
            name="mapPin"
            size={12}
            color={locationStatus === "denied" ? "#34d399" : "#10b981"}
          />
          <span className="location-full">{locationText}</span>
          <span className="location-short">{shortLocation}</span>
        </button>
      </div>

      {/* Right Marquee Ticker (Desktop only) */}
      <div className="live-ticker-wrap">
        <div className="live-ticker-track">
          {tickerItems.concat(tickerItems).map((item, index) => (
            <div key={index} className="ticker-item">
              <span className="ticker-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bottom-live-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          background: #030806;
          border-top: 1px solid #15803d;
          color: #e2e8f0;
          font-size: 0.75rem;
          height: 36px;
          display: flex;
          align-items: center;
          box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .live-status-container {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 0 1.25rem;
          background: #040d0a;
          height: 100%;
          border-right: 1px solid #15803d;
          color: #10b981;
          font-weight: 600;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .live-status-item {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
        }

        .date-short {
          display: none;
        }

        .location-short {
          display: none;
        }

        .clock-time {
          font-family: var(--font-mono, monospace);
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .live-location-btn {
          background: transparent;
          border: none;
          color: #10b981;
          padding: 0;
          cursor: pointer;
          font-weight: 600;
          max-width: 220px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .live-location-btn:hover {
          color: #34d399;
        }

        .live-ticker-wrap {
          flex: 1;
          overflow: hidden;
          position: relative;
          height: 100%;
          display: flex;
          align-items: center;
        }

        .live-ticker-track {
          display: flex;
          align-items: center;
          white-space: nowrap;
          animation: liveTicker 35s linear infinite;
        }
        .live-ticker-track:hover {
          animation-play-state: paused;
        }

        .ticker-item {
          display: inline-flex;
          align-items: center;
          padding: 0 2rem;
          border-right: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
          font-size: 0.75rem;
        }

        .ticker-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #10b981;
          display: inline-block;
          margin-right: 0.6rem;
          box-shadow: 0 0 8px #10b981;
          flex-shrink: 0;
        }

        @keyframes liveTicker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* ═══════════ HIDE ON MOBILE / TABLET ═══════════ */
        @media (max-width: 900px) {
          .bottom-live-bar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

