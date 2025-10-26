# 📊 D3 Lollipop Chart Visualization

This project demonstrates how to build an **interactive lollipop chart** using **D3.js (v7)**.  
The visualization compares **male and female employment rates** for multiple countries from **1991 to 2022**, based on CSV data.

The chart updates dynamically when a user selects a different country from the dropdown menu. It demonstrates data binding, DOM manipulation, and interactive visualization principles in D3.

---

## 🧩 Key Features

- Load and merge multiple datasets (`males_data.csv`, `females_data.csv`)
- Perform **DOM selection** and **data filtering** with D3
- Create **dynamic visual updates** based on user interaction
- Implement **scales**, **axes**, and **legends**
- Use **D3 domains, ranges, and scales** to map data to visual attributes
- Add axis labels and annotations
- Draw **lines and circles** to form a lollipop chart
- Include dropdown-based **interactivity**

---

## 📁 Data and Chart Overview

The data consists of two CSV files in the `dataset/` folder:
- `males_data.csv` – Male employment rates by country and year  
- `females_data.csv` – Female employment rates by country and year  

The chart displays employment rates for **five selected countries**, using a dropdown for selection. When the country is changed, the chart updates to show that country's male and female employment rates across the years.

---

## 🚀 Getting Started

### 1️⃣ Clone and Run

Clone this repository and open it using a **local development server** (e.g., VS Code Live Server):

```bash
git clone <your-repo-url>
cd d3-lollipop-chart
```

Then open `index.html` using a local server.

---

## 🧠 Implementation Steps

### Step 1 — SVG Setup
Create an SVG inside the `div` with the id `myDataVis`.  
Dimensions: **1000 × 600 px**

You can create it in HTML or via JavaScript:
```js
const svg = d3.select("#myDataVis")
  .append("svg")
  .attr("width", 1000)
  .attr("height", 600);
```

---

### Step 2 — Country Dropdown
Create a dropdown menu (`<select>`) inside a container (e.g., `.col-3`) with 5 countries as options.  
When the user selects a new country, update the visualization.

Example:
```html
<select id="countrySelect" class="form-control"></select>
```
```js
d3.select("#countrySelect").on("change", updateChart);
```

---

### Step 3 — Data Loading and Wrangling
Load both CSVs with D3 and preprocess the data:
- Convert year values to JavaScript `Date` objects.
- Convert employment rates to numeric types.

```js
d3.csv("dataset/males_data.csv").then(function(data) {
  data.forEach(d => {
    d.Year = new Date(+d.Year, 0, 1);
    d.Rate = +d.Rate;
  });
});
```

---

### Step 4 — Scales and Axes
Create:
- `xScale` → `d3.scaleTime()` for years (domain: 1990–2023)
- `yScale` → `d3.scaleLinear()` for employment rates (domain: 0–max rate)

Add X and Y axes to the SVG:
```js
svg.append("g").call(d3.axisBottom(xScale));
svg.append("g").call(d3.axisLeft(yScale));
```

---

### Step 5 — Drawing the Lollipop Chart
Each year displays two lollipops — one for males and one for females.

```js
svg.selectAll(".lollipop")
  .data(data)
  .enter()
  .append("line")
  .attr("x1", d => xScale(d.Year))
  .attr("x2", d => xScale(d.Year))
  .attr("y1", yScale(0))
  .attr("y2", d => yScale(d.Rate))
  .attr("stroke", "steelblue");

svg.selectAll(".circle")
  .data(data)
  .enter()
  .append("circle")
  .attr("cx", d => xScale(d.Year))
  .attr("cy", d => yScale(d.Rate))
  .attr("r", 5)
  .attr("fill", "steelblue");
```

Use distinct colors for male and female data and offset slightly to prevent overlap.

---

### Step 6 — Legend and Labels
Add a color-coded legend in the top-right corner:

```js
svg.append("rect").attr("x", 850).attr("y", 50).attr("width", 15).attr("height", 15).style("fill", "steelblue");
svg.append("text").attr("x", 870).attr("y", 62).text("Male Employment Rate");

svg.append("rect").attr("x", 850).attr("y", 75).attr("width", 15).attr("height", 15).style("fill", "tomato");
svg.append("text").attr("x", 870).attr("y", 87).text("Female Employment Rate");
```

Add axis titles:
- X-axis: “Year”
- Y-axis: “Employment Rate”

---

### Step 7 — Interactivity
When the user selects a new country, update the data and transition smoothly to the new values.

Example:
```js
function updateChart() {
  const country = d3.select("#countrySelect").property("value");
  // Filter and update chart based on selected country
}
```

Use D3 transitions to animate updates.

---

## 💡 Visualization Insight

This visualization helps compare **employment trends** between genders across different countries over time.  
The **lollipop chart** format provides a clean and minimal view while allowing users to interactively explore data through selection and animation.

---


