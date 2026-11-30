function createRadarChart(container, data) {
  const size = 400;
  const center = size / 2;
  const radius = 100;
  const numberOfAxes = data.length;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);

  container.appendChild(svg);

  // Dessiner les niveaux du radar
  for (let level = 1; level <= 5; level++) {
    const points = [];

    for (let i = 0; i < numberOfAxes; i++) {
      const angle = (2 * Math.PI * i) / numberOfAxes;
      const distance = radius * (level / 5);

      const x = center + distance * Math.cos(angle);
      const y = center + distance * Math.sin(angle);

      points.push(`${x},${y}`);
    }

    const polygon = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polygon",
    );

    polygon.setAttribute("points", points.join(" "));
    polygon.classList.add("radar-chart__grid");

    svg.appendChild(polygon);
  }
}

const data = [
  { label: "Attaque", value: 120 },
  { label: "Défense", value: 80 },
  { label: "Vitesse", value: 100 },
  { label: "PV", value: 90 },
  { label: "Précision", value: 90 },
];

const container = document.querySelector("#pokemon-radar");

createRadarChart(container, data);
