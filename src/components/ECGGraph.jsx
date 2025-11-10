// ECGGraph.js
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip
);

export default function ECGGraph({ data }) {
  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [
      {
        label: "ECG Signal",
        data: data,
        borderColor: "#3b82f6",
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 0,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(
            0,
            0,
            0,
            context.chart.height
          );
          gradient.addColorStop(0, "rgba(59, 130, 246, 0.2)");
          gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.1)");
          gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
          return gradient;
        },
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        display: true, // ✅ show x-axis
        title: {
          display: true,
          text: "Time (samples)",
          color: "#9ca3af", // gray-400
          font: {
            size: 12,
            weight: "bold",
          },
        },
        grid: {
          color: "rgba(59, 130, 246, 0.1)", // faint blue lines
        },
        ticks: {
          color: "#9ca3af",
          callback: function (value, index) {
            // only show every 10th tick
            return index % 10 === 0 ? value : "";
          },
        },
      },
      y: {
        display: true, // ✅ show y-axis
        title: {
          display: true,
          text: "Amplitude (mV)",
          color: "#9ca3af",
          font: {
            size: 12,
            weight: "bold",
          },
        },
        grid: {
          color: "rgba(59, 130, 246, 0.1)",
        },
        ticks: {
          color: "#9ca3af",
          callback: function (value) {
            return value.toFixed(0); // integer ticks
          },
        },
        min: Math.min(...data) - 10,
        max: Math.max(...data) + 10,
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true, // you can enable hover tooltips now
        backgroundColor: "#1f2937",
        titleColor: "#93c5fd",
        bodyColor: "#e5e7eb",
        borderColor: "#3b82f6",
        borderWidth: 1,
        displayColors: false,
      },
    },
    animation: {
      duration: 0,
    },
    interaction: {
      mode: "nearest",
      intersect: false,
    },
  };

  return (
    <div className="relative w-full h-full">
      {/* Custom grid lines for ECG effect */}
      <div className="absolute inset-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute w-full h-px bg-blue-500/5"
            style={{ top: `${i * 10}%` }}
          ></div>
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute h-full w-px bg-blue-500/5"
            style={{ left: `${i * 5}%` }}
          ></div>
        ))}
        <div
          className="absolute w-full h-px bg-blue-500/10"
          style={{ top: "50%" }}
        ></div>
      </div>

      <div className="absolute top-1 left-1 text-xs text-gray-300 z-10">
        Points: {data.length}
      </div>

      <Line data={chartData} options={options} />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none"></div>
    </div>
  );
}
