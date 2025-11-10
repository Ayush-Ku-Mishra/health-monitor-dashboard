// StatusCard.js - Updated component with enhanced label styling
export default function StatusCard({ label, value, unit, icon, color, percentage, labelStyle }) {
  const getColor = (color) => {
    switch (color) {
      case "red": return {
        bg: "from-rose-500/20 to-rose-700/20",
        border: "border-rose-500/30",
        text: "text-rose-400",
        accent: "bg-rose-500",
        ring: "ring-rose-500/20",
        fill: "rose",
        gradient: "from-rose-300 to-red-400"
      };
      case "yellow": return {
        bg: "from-amber-500/20 to-amber-700/20",
        border: "border-amber-500/30",
        text: "text-amber-400",
        accent: "bg-amber-500",
        ring: "ring-amber-500/20",
        fill: "amber",
        gradient: "from-amber-300 to-yellow-400"
      };
      case "green": return {
        bg: "from-emerald-500/20 to-emerald-700/20",
        border: "border-emerald-500/30",
        text: "text-emerald-400",
        accent: "bg-emerald-500",
        ring: "ring-emerald-500/20",
        fill: "emerald",
        gradient: "from-emerald-300 to-green-400"
      };
      case "blue": return {
        bg: "from-blue-500/20 to-blue-700/20",
        border: "border-blue-500/30",
        text: "text-blue-400",
        accent: "bg-blue-500",
        ring: "ring-blue-500/20",
        fill: "blue",
        gradient: "from-blue-300 to-cyan-400"
      };
      default: return {
        bg: "from-emerald-500/20 to-emerald-700/20",
        border: "border-emerald-500/30",
        text: "text-emerald-400",
        accent: "bg-emerald-500",
        ring: "ring-emerald-500/20",
        fill: "emerald",
        gradient: "from-emerald-300 to-green-400"
      };
    }
  };

  const colorSet = getColor(color);
  
  // Determine the label class based on the labelStyle prop
  const getLabelClass = () => {
    if (labelStyle === "gradient") {
      return `text-base sm:text-lg md:text-xl font-bold uppercase tracking-wider bg-gradient-to-r ${colorSet.gradient} bg-clip-text text-transparent pb-1 drop-shadow-sm`;
    }
    return "text-xs sm:text-sm font-medium text-gray-300 mb-1";
  };

  return (
    <div className={`relative bg-gradient-to-br ${colorSet.bg} backdrop-blur-md rounded-3xl p-3 md:p-5 shadow-xl border ${colorSet.border} overflow-hidden group transition-all duration-300 hover:scale-[1.02]`}>
      <div className="absolute top-0 right-0 w-20 h-20 -mt-10 -mr-10 rounded-full bg-white/5 blur-xl"></div>
      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between">
        <div className="flex-1 text-center sm:text-left mb-3 sm:mb-0">
          <div className={`p-2 md:p-3 rounded-2xl ${colorSet.accent}/20 inline-flex mb-2 md:mb-4 animate-pulse`}>
            <div className={`${colorSet.text}`}>
              {icon}
            </div>
          </div>
          
          {/* Enhanced Label */}
          <h2 className={getLabelClass()}>{label}</h2>
          
          <div className="flex flex-col sm:flex-row sm:items-baseline mt-1 md:mt-2">
            <span className={`text-2xl sm:text-3xl md:text-4xl font-extrabold ${colorSet.text}`}>{value}</span>
            <span className="sm:ml-1 text-xs sm:text-sm text-gray-400">{unit}</span>
          </div>
        </div>
        
        {/* Circular Progress */}
        <div className="relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              className="fill-none stroke-gray-700 stroke-[10]" 
            />
            
            {/* Progress circle with gradient */}
            <circle 
              cx="50" 
              cy="50" 
              r="40"
              className="fill-none stroke-[10]" 
              stroke={`url(#gradient-${colorSet.fill})`}
              strokeDasharray="251.2"
              strokeDashoffset={251.2 - (percentage * 251.2 / 100)}
              strokeLinecap="round"
            />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id={`gradient-${colorSet.fill}`} x1="0%" y1="0%" x2="100%" y2="100%">
                {color === "red" && (
                  <>
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#e11d48" />
                  </>
                )}
                {color === "yellow" && (
                  <>
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </>
                )}
                {color === "green" && (
                  <>
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </>
                )}
                {color === "blue" && (
                  <>
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </>
                )}
              </linearGradient>
            </defs>
          </svg>
          
          {/* Percentage text inside circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-xs sm:text-sm md:text-lg font-bold ${colorSet.text}`}>
              {Math.round(percentage)}%
            </span>
          </div>
        </div>
      </div>
      
      {/* Optional: add a subtle shine effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
    </div>
  );
}