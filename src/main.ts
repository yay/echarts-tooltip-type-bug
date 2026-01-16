import "./style.css";
import * as echarts from "echarts";
import type { CallbackDataParams } from "echarts/types/dist/shared";

document.addEventListener("DOMContentLoaded", () => {
  const chartContainer = document.getElementById("app");
  if (!chartContainer) return;
  chartContainer.style.width = "100%";
  chartContainer.style.height = "600px";
  document.body.appendChild(chartContainer);

  const chart = echarts.init(chartContainer);

  const option: echarts.EChartsOption = {
    xAxis: {
      type: "category",
      data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        data: [150, 230, 224, 218, 135, 147, 260],
        type: "line",
        name: "Weekly Data", // Add a name so seriesName has a value
      },
    ],

    tooltip: {
      trigger: "axis", // or "item"
      formatter: (params) => {
        const param = (Array.isArray(params) ? params[0] : params) as CallbackDataParams;
        return `${param.name}, ${param.seriesName || 'Series'}`;
      },
    },
  };

  chart.setOption(option);
});