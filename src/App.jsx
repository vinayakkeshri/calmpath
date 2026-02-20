import React, { useState, useMemo } from "react";

/* ---------- REUSABLE COMPONENTS ---------- */

const cardBase =
  "w-full max-w-md mx-auto mb-6 p-6 rounded-3xl bg-white shadow-lg transition-all duration-300";

function Card({ children, highlighted }) {
  return (
    <div
      className={`${cardBase} ${
        highlighted ? "ring-2 ring-[#A8D5BA] shadow-xl" : "hover:shadow-xl"
      }`}
    >
      {children}
    </div>
  );
}

function Button({ children, onClick, variant = "primary", disabled }) {
  const base =
    "w-full py-3 rounded-2xl text-lg font-medium mt-4 transition-all duration-200";

  const styles = {
    primary: "bg-[#2E2E2E] text-white hover:opacity-90",
    soft: "bg-[#A8D5BA] text-black hover:opacity-90",
    secondary: "bg-[#C9E4F6] text-black hover:opacity-90",
    danger: "bg-[#F6B8A8] text-black hover:opacity-90",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm text-gray-600 mb-1">
      <span>{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}

function LevelBadge({ level }) {
  const color =
    level <= 3
      ? "bg-green-100 text-green-700"
      : level <= 6
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${color}`}>
      {level}/10
    </span>
  );
}

/* ---------- MAIN COMPONENT ---------- */

export default function CalmPathPrototype() {
  const [screen, setScreen] = useState("onboarding");

  const [noise, setNoise] = useState(5);
  const [crowd, setCrowd] = useState(5);
  const [light, setLight] = useState(5);

  const [destination, setDestination] = useState("");
  const [originType, setOriginType] = useState("current");
  const [origin, setOrigin] = useState("");
  const [selectedRoute, setSelectedRoute] = useState(null);

  const steps = [
    "Walk straight for 200 meters",
    "Turn left at quiet residential lane",
    "Board Metro at Green Line",
    "Exit at Central Station",
  ];
  const [currentStep, setCurrentStep] = useState(0);

  const savedHome = "Home - JP Nagar";

  const calmScore = useMemo(() => {
    return Math.round((noise + crowd + light) / 3);
  }, [noise, crowd, light]);

  const recommendedRoute = useMemo(() => {
    if (calmScore >= 7) return 1;
    if (calmScore >= 4) return 2;
    return 3;
  }, [calmScore]);

  const routes = [
    {
      id: 1,
      title: "🌿 Most Calm Route",
      time: "28 min",
      distance: "6.2 km",
      noise: 2,
      crowd: 3,
      traffic: "Low",
      lighting: "Soft / Residential",
      description:
        "Avoids highways and busy intersections. Uses quieter internal roads.",
    },
    {
      id: 2,
      title: "🧘 Balanced Route",
      time: "22 min",
      distance: "5.8 km",
      noise: 5,
      crowd: 5,
      traffic: "Moderate",
      lighting: "Mixed",
      description:
        "Mix of calm streets and main roads. Balanced comfort and efficiency.",
    },
    {
      id: 3,
      title: "⚡ Fastest Route",
      time: "17 min",
      distance: "5.1 km",
      noise: 8,
      crowd: 7,
      traffic: "High",
      lighting: "Bright / Commercial",
      description: "Main roads and highways. Faster but higher stimulation.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F9F8] to-[#EAF4F1] flex flex-col items-center justify-center p-6 relative">
      {/* ---------------- SENSITIVITY PAGE ---------------- */}
      {screen === "onboarding" && (
        <Card>
          <h1 className="text-2xl font-semibold text-center mb-2">
            Personalize Your Comfort 🌿
          </h1>
          <p className="text-center text-sm text-gray-600 mb-4">
            Calm Priority Score: <strong>{calmScore}/10</strong>
          </p>

          {[
            {
              label: "Noise Sensitivity",
              value: noise,
              setter: setNoise,
            },
            { label: "Crowd Sensitivity", value: crowd, setter: setCrowd },
            { label: "Light Sensitivity", value: light, setter: setLight },
          ].map((item) => (
            <div key={item.label} className="mb-5">
              <div className="flex justify-between mb-1 text-sm">
                <label>{item.label}</label>
                <span className="bg-gray-100 px-2 py-1 rounded-lg">
                  {item.value}/10
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={item.value}
                onChange={(e) => item.setter(Number(e.target.value))}
                className="w-full accent-[#A8D5BA]"
              />
            </div>
          ))}

          <Button variant="soft" onClick={() => setScreen("home")}>
            Save Preferences
          </Button>
        </Card>
      )}

      {/* ---------------- HOME ---------------- */}
      {screen === "home" && (
        <Card>
          <h2 className="text-xl font-semibold mb-4 text-center">
            Plan Your Route
          </h2>
          <p className="text-center text-sm text-gray-500 mb-6">
            Calm Priority Score: {calmScore}/10
          </p>

          <label className="font-medium block mb-2">Origin</label>
          <div className="flex gap-4 mb-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={originType === "current"}
                onChange={() => setOriginType("current")}
              />
              Current Location
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={originType === "manual"}
                onChange={() => setOriginType("manual")}
              />
              Enter Manually
            </label>
          </div>

          {originType === "manual" && (
            <input
              type="text"
              placeholder="Enter starting location"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full p-4 rounded-xl border border-gray-200 mb-4"
            />
          )}

          <label className="font-medium block mb-2">Destination</label>
          <input
            type="text"
            placeholder="Enter destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full p-4 rounded-xl border border-gray-200"
          />

          <div
            onClick={() => setDestination(savedHome)}
            className="mt-3 p-3 bg-gray-100 rounded-xl cursor-pointer text-sm"
          >
            📍 {savedHome}
          </div>

          <Button
            onClick={() => setScreen("routes")}
            disabled={!destination || (originType === "manual" && !origin)}
          >
            Find Calm Routes
          </Button>
        </Card>
      )}

      {/* ---------------- IMPROVED ROUTES PAGE ---------------- */}
      {screen === "routes" && (
        <>
          <h2 className="text-2xl font-semibold mb-2 text-center">
            Compare Routes
          </h2>
          <p className="text-center text-sm text-gray-500 mb-6">
            Based on your sensitivity preferences
          </p>

          {routes.map((route) => {
            const isRecommended = route.id === recommendedRoute;

            return (
              <Card
                key={route.id}
                highlighted={isRecommended || selectedRoute === route.id}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{route.title}</h3>
                    {isRecommended && (
                      <div className="text-xs text-green-700 font-medium mt-1">
                        🌿 Recommended for your comfort level
                      </div>
                    )}
                  </div>
                  <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                    {route.time}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                  {route.description}
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <InfoRow label="Distance" value={route.distance} />
                  <InfoRow
                    label="Noise Level"
                    value={<LevelBadge level={route.noise} />}
                  />
                  <InfoRow
                    label="Crowd Density"
                    value={<LevelBadge level={route.crowd} />}
                  />
                  <InfoRow label="Traffic" value={route.traffic} />
                  <InfoRow label="Lighting" value={route.lighting} />
                </div>

                <Button
                  variant="secondary"
                  onClick={() => {
                    setSelectedRoute(route.id);
                    setCurrentStep(0);
                    setScreen("navigation");
                  }}
                >
                  Start Navigation
                </Button>
              </Card>
            );
          })}
        </>
      )}

      {/* ---------------- NAVIGATION ---------------- */}
      {screen === "navigation" && (
        <Card highlighted>
          <div className="text-sm text-gray-500 text-center mb-2">
            Step {currentStep + 1} of {steps.length}
          </div>

          <div className="bg-gray-200 rounded-2xl h-40 mb-6 flex items-center justify-center text-gray-500 text-sm">
            Map Preview Area
          </div>

          <div className="text-xl font-semibold text-center mb-4">
            {steps[currentStep]}
          </div>

          {currentStep + 1 < steps.length && (
            <div className="text-sm text-gray-600 text-center mb-4">
              Next: {steps[currentStep + 1]}
            </div>
          )}

          <Button
            variant="soft"
            onClick={() => {
              if (currentStep + 1 < steps.length) {
                setCurrentStep(currentStep + 1);
              } else {
                setScreen("home");
              }
            }}
          >
            {currentStep + 1 < steps.length ? "Next Step" : "Finish Journey"}
          </Button>
        </Card>
      )}

      {/* ---------------- EMERGENCY ---------------- */}
      {screen === "calm" && (
        <Card highlighted>
          <h2 className="text-xl font-semibold text-center mb-4">
            Emergency Support Activated 🚨
          </h2>
          <p className="text-center text-sm mb-4">
            Your live location is being shared.
          </p>
          <Button variant="danger">Call Caregiver</Button>
          <Button variant="secondary">Call Emergency Services</Button>
          <Button variant="soft" onClick={() => setScreen("home")}>
            Cancel
          </Button>
        </Card>
      )}

      {screen !== "calm" && (
        <button
          type="button"
          onClick={() => setScreen("calm")}
          className="fixed bottom-14 left-1/2 -translate-x-1/2 bg-[#F6B8A8] hover:scale-105 transition px-8 py-3 rounded-full shadow-xl font-medium"
        >
          Emergency Calm Mode
        </button>
      )}
    </div>
  );
}
