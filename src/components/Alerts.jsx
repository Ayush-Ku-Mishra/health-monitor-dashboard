// Alerts.js - Enhanced for better responsiveness
export default function Alerts({ heartRate, spo2 }) {
  let alertStatus = "normal";
  let alertTitle = "All Vital Signs Normal";
  let alertMessage = "Patient's vital signs are within expected ranges.";
  let recommendations = ["Continue routine monitoring"];
  
  if (heartRate > 120) {
    alertStatus = "critical";
    alertTitle = "Tachycardia Detected";
    alertMessage = "Heart rate is abnormally elevated. Immediate assessment recommended.";
    recommendations = [
      "Check patient for signs of distress",
      "Assess for pain, anxiety, or fever",
      "Consider ECG if symptoms persist"
    ];
  } else if (heartRate < 50) {
    alertStatus = "warning";
    alertTitle = "Bradycardia Detected";
    alertMessage = "Heart rate is below normal range. Close monitoring required.";
    recommendations = [
      "Check medication history",
      "Monitor for symptoms of dizziness",
      "Consider patient's baseline heart rate"
    ];
  } else if (spo2 < 90) {
    alertStatus = "critical";
    alertTitle = "Hypoxemia Alert";
    alertMessage = "Oxygen saturation is critically low. Immediate intervention needed.";
    recommendations = [
      "Administer supplemental oxygen",
      "Position patient appropriately",
      "Prepare for possible respiratory support"
    ];
  } else if (spo2 < 95) {
    alertStatus = "warning";
    alertTitle = "Mild Hypoxemia";
    alertMessage = "Oxygen saturation is below optimal levels. Increased monitoring advised.";
    recommendations = [
      "Encourage deep breathing exercises",
      "Monitor for respiratory distress",
      "Check oxygen device if applicable"
    ];
  }

  const getStatusStyles = (status) => {
    switch (status) {
      case "critical": return {
        bg: "bg-gradient-to-r from-rose-900/50 to-red-900/50",
        border: "border-rose-500/30",
        icon: "text-rose-500",
        title: "text-rose-400"
      };
      case "warning": return {
        bg: "bg-gradient-to-r from-amber-900/50 to-yellow-900/50",
        border: "border-amber-500/30",
        icon: "text-amber-500",
        title: "text-amber-400"
      };
      case "normal": return {
        bg: "bg-gradient-to-r from-emerald-900/50 to-teal-900/50",
        border: "border-emerald-500/30",
        icon: "text-emerald-500",
        title: "text-emerald-400"
      };
    }
  };

  const styles = getStatusStyles(alertStatus);

  return (
    <div className={`${styles.bg} backdrop-blur-md rounded-3xl overflow-hidden border ${styles.border} shadow-xl`}>
      <div className="p-4 md:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4">
          <div className={`p-3 md:p-4 ${styles.icon} bg-white/10 rounded-2xl mb-3 sm:mb-0 sm:mr-5 shadow-lg`}>
            {alertStatus === "critical" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z"/>
              </svg>
            ) : alertStatus === "warning" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-7v2h2v-2h-2zm0-8v6h2V7h-2z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1.177-7.86l-2.765-2.767L7 12.431l3.823 3.825L18 8.983l-1.06-1.06-6.117 6.216z"/>
              </svg>
            )}
          </div>
          <div className="text-center sm:text-left">
            <h2 className={`text-xl md:text-2xl font-bold ${styles.title}`}>{alertTitle}</h2>
            <p className="text-gray-300 mt-1 text-sm md:text-lg">{alertMessage}</p>
          </div>
        </div>
        
        {alertStatus !== "normal" && (
          <div className="mt-4 px-2 sm:pl-20">
            <h3 className="text-white text-xs md:text-sm font-medium mb-2">Recommended Actions:</h3>
            <div className="space-y-2">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex items-center">
                  <div className={`h-2 w-2 ${styles.icon} rounded-full mr-2`}></div>
                  <span className="text-xs md:text-sm text-gray-300">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {alertStatus !== "normal" && (
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-black/20 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center mb-3 sm:mb-0">
            <div className={`h-2 sm:h-3 w-2 sm:w-3 ${styles.icon} rounded-full animate-pulse mr-2`}></div>
            <span className="text-xs sm:text-sm text-gray-400">Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
          <button className={`w-full sm:w-auto px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium
            ${alertStatus === "critical" ? "bg-rose-600 hover:bg-rose-700" : 
              alertStatus === "warning" ? "bg-amber-600 hover:bg-amber-700" : 
              "bg-emerald-600 hover:bg-emerald-700"} 
            transition-colors`}>
            Acknowledge
          </button>
        </div>
      )}
    </div>
  );
}