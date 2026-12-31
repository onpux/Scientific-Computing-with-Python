(function () {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function addRow(tableId, values) {
    const row = document.createElement("tr");
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    document.querySelector("#" + tableId + " tbody").appendChild(row);
  }

  function validateDataset(rows) {
    if (!rows.length) throw new Error("Synthetic scientific dataset is empty");
    rows.forEach((row) => {
      if (!Number.isFinite(row.time) || !Number.isFinite(row.height) || !Number.isFinite(row.position)) {
        throw new Error("Invalid synthetic scientific dataset type");
      }
    });
  }

  fetch("data/synthetic_scientific.csv", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Could not load local synthetic dataset");
      return response.text();
    })
    .then((text) => {
      const lines = text.trim().split(/\r?\n/);
      const headers = lines.shift().split(",");
      return lines.map((line) => {
        const values = line.split(",");
        const row = {};
        headers.forEach((header, index) => { row[header] = values[index].trim(); });
        return {
          time: Number(row.time),
          height: Number(row.height),
          position: Number(row.position)
        };
      });
    })
    .then((rows) => {
      validateDataset(rows);
      renderFreeFall(rows);
      renderUnits();
      renderOscillator(rows);
    })
    .catch((error) => {
      const message = document.createElement("p");
      message.textContent = error.message;
      message.setAttribute("role", "alert");
      document.getElementById("project1").appendChild(message);
    });

  function renderFreeFall(rows) {
    const svg = d3.select("#free-fall-chart");
    const margin = { top: 30, right: 20, bottom: 40, left: 50 };
    const width = 420 - margin.left - margin.right;
    const height = 220 - margin.top - margin.bottom;
    const g = svg.append("g").attr("transform", "translate(" + margin.left + "," + margin.top + ")");
    const x = d3.scaleLinear().domain([0, d3.max(rows, (d) => d.time)]).range([0, width]);
    const y = d3.scaleLinear().domain([0, d3.max(rows, (d) => d.height)]).range([height, 0]);
    g.append("g").attr("transform", "translate(0," + height + ")").call(d3.axisBottom(x));
    g.append("g").call(d3.axisLeft(y));
    g.append("path").datum(rows).attr("fill", "none").attr("stroke", "#8a1c1c").attr("stroke-width", 3)
      .attr("d", d3.line().x((d) => x(d.time)).y((d) => y(d.height)));
    g.selectAll("circle").data(rows).enter().append("circle")
      .attr("cx", (d) => x(d.time)).attr("cy", (d) => y(d.height)).attr("r", 5).attr("fill", "#8a1c1c")
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", (d) => "Time " + d.time + " seconds, simulated height " + d.height + " meters")
      .on("focus mouseenter", function () { d3.select(this).attr("stroke", "#111").attr("stroke-width", 3); })
      .on("blur mouseleave", function () { d3.select(this).attr("stroke", null); });
    rows.forEach((d) => addRow("free-fall-table", [d.time, d.height]));
  }

  function renderUnits() {
    const units = [
      { type: "Length", from: "meter", to: "kilometer", factor: 0.001 },
      { type: "Mass", from: "gram", to: "kilogram", factor: 0.001 },
      { type: "Energy", from: "joule", to: "kilojoule", factor: 0.001 },
      { type: "Time", from: "second", to: "minute", factor: 1 / 60 },
      { type: "Pressure", from: "pascal", to: "bar", factor: 1e-5 }
    ];
    const select = document.getElementById("unitSelect");
    units.forEach((unit, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = unit.from + " -> " + unit.to;
      select.appendChild(option);
      addRow("unit-table", [unit.type, unit.from, unit.to, unit.factor]);
    });
    document.getElementById("convertButton").addEventListener("click", () => {
      const value = Number(document.getElementById("unitInput").value);
      if (!Number.isFinite(value)) {
        document.getElementById("unitResult").textContent = "Please enter a finite value.";
        return;
      }
      const unit = units[Number(select.value)];
      document.getElementById("unitResult").textContent = value + " " + unit.from + " = " + (value * unit.factor) + " " + unit.to;
    });
  }

  function renderOscillator(rows) {
    const svg = d3.select("#oscillator-chart");
    const margin = { top: 30, right: 20, bottom: 40, left: 50 };
    const width = 420 - margin.left - margin.right;
    const height = 220 - margin.top - margin.bottom;
    const g = svg.append("g").attr("transform", "translate(" + margin.left + "," + margin.top + ")");
    const x = d3.scaleLinear().domain(d3.extent(rows, (d) => d.time)).range([0, width]);
    const y = d3.scaleLinear().domain([-1, 1]).range([height, 0]);
    g.append("g").attr("transform", "translate(0," + height + ")").call(d3.axisBottom(x));
    g.append("g").call(d3.axisLeft(y));
    g.append("path").datum(rows).attr("fill", "none").attr("stroke", "#8a1c1c").attr("stroke-width", 3)
      .attr("d", d3.line().x((d) => x(d.time)).y((d) => y(d.position)));
    g.selectAll("circle").data(rows).enter().append("circle")
      .attr("cx", (d) => x(d.time)).attr("cy", (d) => y(d.position)).attr("r", 4).attr("fill", "#8a1c1c")
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", (d) => "Time " + d.time + " seconds, position " + d.position)
      .on("focus mouseenter", function () { d3.select(this).attr("stroke", "#111").attr("stroke-width", 3); })
      .on("blur mouseleave", function () { d3.select(this).attr("stroke", null); });
    rows.forEach((d) => addRow("oscillator-table", [d.time, d.position]));
  }
})();
