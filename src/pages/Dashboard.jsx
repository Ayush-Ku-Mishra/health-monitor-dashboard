// Dashboard.js
import React, { useEffect, useState } from "react";
import { db, ref, onValue } from "../firebaseConfig";
import StatusCard from "../components/StatusCard";
import ECGGraph from "../components/ECGGraph";
import Alerts from "../components/Alerts";

export default function Dashboard() {
  const [heartRate, setHeartRate] = useState(0);
  const [spo2, setSpo2] = useState(0);
  const [ecgData, setEcgData] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Set up the real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Clean up the interval when component unmounts
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ecgRef = ref(db, "patients/susil_bed-1/ecg_stream");
    const hrRef = ref(db, "patients/susil_bed-1/latest/hr");
    const spo2Ref = ref(db, "patients/susil_bed-1/latest/spo2");

    onValue(hrRef, (snapshot) => {
      console.log("🔥 HR:", snapshot.val());
      setHeartRate(snapshot.val() || 0);
    });

    onValue(spo2Ref, (snapshot) => {
      console.log("🩸 SpO₂:", snapshot.val());
      setSpo2(snapshot.val() || 0);
    });

    onValue(ecgRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Each item has { batch: {...}, ts: ... }
        const batches = Object.values(data)
          .map((entry) => Object.values(entry.batch || {})) // extract inner numeric batch
          .flat(); // flatten all into one array

        console.log("💓 ECG Flattened Points:", batches.slice(-10));
        setEcgData(batches.slice(-100)); // keep only last 100 points
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900 text-white p-3 sm:p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-6 md:mb-10 pb-4 md:pb-6 border-b border-blue-500/30">
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="bg-blue-500 p-3 md:p-4 rounded-full mr-3 md:mr-4 shadow-lg shadow-blue-500/50 transform rotate-12">
              <span className="text-2xl md:text-3xl">❤️</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              HealthPulse Monitor
            </h1>
          </div>
          <div className="px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full shadow-lg text-xs sm:text-sm font-medium flex items-center">
            <div className="flex items-center mr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1 text-red-400 animate-pulse"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <circle cx="10" cy="10" r="10" />
              </svg>
              <span>Live Monitoring</span>
            </div>
            <span className="text-blue-300">•</span>
            <span className="ml-2">{currentTime.toLocaleTimeString()}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <StatusCard
            label="Heart Rate"
            value={heartRate}
            unit="bpm"
            icon={<span className="text-4xl md:text-5xl">❤️</span>}
            color={
              heartRate > 100 ? "red" : heartRate < 60 ? "yellow" : "green"
            }
            percentage={heartRate > 0 ? (heartRate / 200) * 100 : 0}
            labelStyle="gradient" // New prop for enhanced label styling
          />

          <StatusCard
            label="SpO₂"
            value={spo2}
            unit="%"
            icon={<span className="text-4xl md:text-5xl">🫁</span>}
            color={spo2 < 95 ? "red" : spo2 < 98 ? "yellow" : "blue"}
            percentage={spo2}
            labelStyle="gradient" // New prop for enhanced label styling
          />
          <StatusCard
            label="Overall Status"
            value={
              spo2 < 95 || heartRate > 100 || heartRate < 60
                ? "Attention Required"
                : "Normal"
            }
            unit=""
            icon={
              spo2 < 95 || heartRate > 100 || heartRate < 60 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 md:h-12 md:w-12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 md:h-12 md:w-12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1.177-7.86l-2.765-2.767L7 12.431l3.823 3.825L18 8.983l-1.06-1.06-6.117 6.216z" />
                </svg>
              )
            }
            color={
              spo2 < 95 || heartRate > 100 || heartRate < 60
                ? "yellow"
                : "green"
            }
            percentage={100}
            labelStyle="gradient"
          />
        </div>

        <div className="mb-6 md:mb-8">
          <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-lg rounded-3xl p-4 md:p-6 shadow-xl border border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6">
              <h2 className="text-lg md:text-xl font-bold text-blue-400 mb-2 sm:mb-0">
                ECG Live Graph
              </h2>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
                Real-time
              </span>
            </div>
            <div className="h-[200px] sm:h-[250px] md:h-[300px]">
              <ECGGraph data={ecgData} />
            </div>
          </div>
        </div>

        <Alerts heartRate={heartRate} spo2={spo2} />
      </div>
    </div>
  );
}
