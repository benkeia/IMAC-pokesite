function createRadarChart(container, data) {
  const size = 400;
  const center = size / 2;
  const radius = 100;
  const numberOfAxes = data.length;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("radar-chart__svg");
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Graphique radar des statistiques");

  container.appendChild(svg);

  // Dessiner les niveaux du radar
  for (let level = 1; level <= 5; level++) {
    const points = [];

    for (let i = 0; i < numberOfAxes; i++) {
      const angle = (2 * Math.PI * i) / numberOfAxes - Math.PI / 2;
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

  // Dessiner les axes depuis le centre
  for (let i = 0; i < numberOfAxes; i++) {
    const angle = (2 * Math.PI * i) / numberOfAxes - Math.PI / 2;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", x);
    line.setAttribute("y2", y);
    line.classList.add("radar-chart__axis");

    svg.appendChild(line);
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
