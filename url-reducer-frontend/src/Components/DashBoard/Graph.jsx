import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";
// import { useTheme } from '../contextApi/ThemeContext'; // Import if you need to dynamically switch all colors

ChartJS.register(
  BarElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Legend,
  Filler
);

const Graph = ({ graphData: propGraphData }) => {
  // 💥 FIX: Ensure graphData is an array to prevent errors
  const graphData = propGraphData || [];
  
  // Theme Colors for a Modern Dashboard Look
  const ACCENT_BLUE = 'rgb(173, 216, 230)'; // Tailwind blue-500
  const TEXT_COLOR = 'black'; // Tailwind gray-200 (for dark backgrounds)
  const AXIS_LINE_COLOR = 'grey'; // Faint white/gray for dark mode grid

  const labels = graphData.map((item, i) => `${item.clickDate}`);
  const userPerDaya = graphData.map((item) => item.count);

  const data = {
    labels:
     graphData.length > 0
        ? labels
        : ["Get", "Your", "Link", "Analytics", "Data", "From", "Our", "Free", "Web", "Service", "Application", "And", "Get", "Updates"],
    datasets: [
      {
        label: "Total Clicks",
        data:
         graphData.length > 0
            ? userPerDaya
            : [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1],
        
        // 1. Bar Color: Use the primary ACCENT_BLUE
        backgroundColor: ACCENT_BLUE,
        // 2. Remove Border Color for a cleaner look
        borderColor: ACCENT_BLUE, 
        pointBorderColor: "red", // Not used in bar chart, but kept for compatibility
        fill: false, // Set to false for a cleaner bar chart
        tension: 0.4, // Not used in bar chart
        barThickness: 25, // Let Chart.js handle thickness
        categoryPercentage: 0.8, // Slightly thinner bars
        barPercentage: 0.9,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
            color: TEXT_COLOR, // Legend text color for dark mode readability
            font: {
                size: 14,
            }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)', // Darker tooltip background
        titleColor: '#fff',
        bodyColor: '#fff',
        bodyFont: {
            size: 14
        },
        callbacks: {
            // Add a suffix to the click count
            label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                    label += ': ';
                }
                if (context.parsed.y !== null) {
                    label += context.parsed.y.toLocaleString() + ' clicks';
                }
                return label;
            }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        // Grid lines and ticks for Dark Mode
        grid: {
            color: AXIS_LINE_COLOR,
            borderColor: AXIS_LINE_COLOR,
        },
        ticks: {
          callback: function (value) {
            if (Number.isInteger(value)) {
              return value.toString();
            }
            return "";
          },
           color: TEXT_COLOR, // Tick labels color
        },
        title: {
          display: true,
          text: "Number Of Clicks",
          font: {
            family: "Arial",
            size: 16,
            weight: "bold",
            color: TEXT_COLOR, // Axis title color
          },
        },
      },
      x: {
        beginAtZero: true,
        // Grid lines and ticks for Dark Mode
        grid: {
            color: AXIS_LINE_COLOR,
            borderColor: AXIS_LINE_COLOR,
            drawOnChartArea: false, // Hides vertical grid lines for a cleaner look
        },
        title: {
          display: true,
          text: "Date",
          font: {
            family: "Arial",
            size: 16,
            weight: "bold",
            color: TEXT_COLOR, // Axis title color
          },
        },
        ticks: {
            color: TEXT_COLOR, // Tick labels color
        }
      },
    },
  };

  // Ensure the chart has a dedicated container with a height
  return (
    <div className="w-full h-80 md:h-96"> 
        <Bar data={data} options={options} />
    </div>
  );
};

export default Graph;