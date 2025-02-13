// Dropdown change event listener
document.getElementById("choosecountry").addEventListener("change", drawLollipopChart);

// Dimensions for frames 
const w = 1000, h = 600, frame = { T: 50, R: 180, B: 50, L: 70 };

// SVG 
const svg = d3.select("#myDataVis").select("svg")
    .attr("width", w).attr("height", h);
    
// X-axis and Y-axis 
const XAxis = d3.scaleTime().range([frame.L, w - frame.R]);
const YAxis = d3.scaleLinear().range([h - frame.B, frame.T]);

// X-axis and Y-axis Grouping
svg.append("g").attr("class", "x-axis").attr("transform", `translate(0, ${h - frame.B})`);
svg.append("g").attr("class", "y-axis").attr("transform", `translate(${frame.L}, 0)`);

// X-axis and Y-axis Labeling
svg.append("text")
    .attr("class", "x-label").attr("x", w / 2).attr("y", h - 10).attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Year");

svg.append("text")
    .attr("class", "y-label").attr("transform", "rotate(-90)").attr("x", -h / 2).attr("y", 25).attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Employment Rate");

// Adding Legend to show what the color represents
const legend = svg.append("g")
    .attr("class", "legend").attr("transform", `translate(${w - 200}, 50)`);
    const legend_info = [
        { color: "#E91E63", text: "Female Employment Rate" },
        { color: "#355C75", text: "Male Employment Rate" }
    ];
    
    legend_info.forEach((item, i) => {
        const entry = legend.append("g").attr("transform", `translate(0, ${i * 25})`);
        entry.append("rect").attr("width", 15).attr("height", 15).attr("fill", item.color);
        entry.append("text").attr("x", 25).attr("y", 12).text(item.text).style("font-size", "14px");
    });

// Load CSV file and store it in two arrays.
// name female_data and male_data as given
let female_data, male_data;
Promise.all([d3.csv('data/females_data.csv'),d3.csv('data/males_data.csv')])
    .then(function (values) {
        female_data = values[0];
        male_data = values[1];
        console.log('Loaded the females_data.csv and males_data.csv');

    // Convert Year to Date format
    female_data.forEach(d => d.Year = new Date(+d.Year, 0, 1));
    male_data.forEach(d => d.Year = new Date(+d.Year, 0, 1));

    // Set default country and draw chart
    document.getElementById("choosecountry").value = "United States";
    drawLollipopChart();
});

// To draw the lollipop chart.
function drawLollipopChart() {
    const selected_C = document.getElementById("choosecountry").value;
    if (!selected_C) return;

    const f_Cdata = female_data.map(d => ({ year: d.Year, rate: +d[selected_C] }));
    const m_Cdata = male_data.map(d => ({ year: d.Year, rate: +d[selected_C] }));

    // Set scale domains
    XAxis.domain([new Date(1990, 0, 1), new Date(2023, 0, 1)]);
    YAxis.domain([0, d3.max([...f_Cdata, ...m_Cdata], d => d.rate) * 1.1]);

    // Update X-axis and Y-axis
    svg.select(".x-axis")
        .transition().duration(750) .call(d3.axisBottom(XAxis).ticks(d3.timeYear.every(5)).tickFormat(d3.timeFormat("%Y")));

    svg.select(".y-axis")
        .transition().duration(750) .call(d3.axisLeft(YAxis));

    // Update Lollipop sticks and circles- mentioned color
    updateLollipops(svg, f_Cdata, "female", "#E91E63", 16);
    updateLollipops(svg, m_Cdata, "male", "#355C75", 7);
}

// Update the lollipop chart (lines(lolli) and circles(pop))
function updateLollipops(svg, data, name, clr, gap) {
    // Lines(lolli) (Lollipop Sticks)
    const lolli = svg.selectAll(`.line-${name}`).data(data);

    lolli.enter()
        .append("line")
        .attr("class", `line-${name}`)
        .merge(lolli)
        .transition().duration(750)
        .attr("x1", d => XAxis(d.year) + gap).attr("x2", d => XAxis(d.year) + gap)
        .attr("y1", YAxis(0)).attr("y2", d => YAxis(d.rate))
        .attr("stroke", clr).attr("stroke-width", 2);
    lolli.exit().remove();

    // Circles(pop) (Lollipop Heads)
    const pop = svg.selectAll(`.circle-${name}`).data(data);

    pop.enter()
        .append("circle")
        .attr("class", `circle-${name}`)
        .merge(pop)
        .transition().duration(750)
        .attr("cx", d => XAxis(d.year) + gap).attr("cy", d => YAxis(d.rate))
        .attr("r", 5).attr("fill", clr);
    pop.exit().remove();
}