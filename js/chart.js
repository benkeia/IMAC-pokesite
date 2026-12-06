function createRadarChart(svg, data, color = "#36a2eb", maxValue = 255) {
  const svgNS = "http://www.w3.org/2000/svg";
  const size = 400;
  const center = size / 2;
  const radius = 115;
  const levels = 5;
  const total = data.length;

  // calcule les coordonnées d'un point en partant du haut
  function getPoint(distance, index) {
    const angle = (2 * Math.PI * index) / total - Math.PI / 2;
    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle),
    };
  }

  function getDescription(value) {
    if (value >= 150) return "Exceptionnel";
    if (value >= 120) return "Fantastique";
    if (value >= 95) return "Très bon";
    if (value >= 70) return "Bon";
    if (value >= 45) return "Passable";
    return "Pas top";
  }

  svg.innerHTML = "";
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Graphique des statistiques");

  // Dessine les hexagones
  for (let level = 1; level <= levels; level++) {
    const distance = radius * (level / levels);
    const points = [];

    for (let i = 0; i < total; i++) {
      const point = getPoint(distance, i);
      points.push(`${point.x},${point.y}`);
    }

    const polygon = document.createElementNS(svgNS, "polygon");
    polygon.setAttribute("points", points.join(" "));
    polygon.classList.add("radar-grid");
    svg.appendChild(polygon);
  }

  // dessine les axes, place les textes dans le prolongement des axes
  for (let i = 0; i < total; i++) {
    const outer = getPoint(radius, i);

    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", outer.x);
    line.setAttribute("y2", outer.y);
    line.classList.add("radar-axis");
    svg.appendChild(line);

    const isVertical = Math.abs(outer.x - center) < 10;
    const labelPos = getPoint(isVertical ? radius + 28 : radius + 42, i);

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", labelPos.x);
    label.setAttribute("y", labelPos.y - 7);
    label.style.animationDelay = `${i * 45}ms`;
    label.classList.add("radar-label");

    const nameSpan = document.createElementNS(svgNS, "tspan");
    nameSpan.setAttribute("x", labelPos.x);
    nameSpan.textContent = data[i].label;

    const descSpan = document.createElementNS(svgNS, "tspan");
    descSpan.setAttribute("x", labelPos.x);
    descSpan.setAttribute("dy", "1.3em");
    descSpan.classList.add("radar-desc");
    descSpan.textContent = getDescription(data[i].value);

    label.appendChild(nameSpan);
    label.appendChild(descSpan);
    svg.appendChild(label);
  }

  // crée le polygone des stats normalisées
  const dataPoints = [];
  const polygonPoints = [];

  for (let i = 0; i < total; i++) {
    const ratio = data[i].value / maxValue;
    const point = getPoint(radius * ratio, i);
    dataPoints.push(point);
    polygonPoints.push(`${point.x},${point.y}`);
  }

  const area = document.createElementNS(svgNS, "polygon");
  area.setAttribute("points", polygonPoints.join(" "));
  area.style.fill = color;
  area.style.stroke = color;
  area.classList.add("radar-area");
  svg.appendChild(area);

  // on ajoute un point sur chaque sommet du polygone
  for (let i = 0; i < total; i++) {
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", dataPoints[i].x);
    circle.setAttribute("cy", dataPoints[i].y);
    circle.setAttribute("r", 3.5);
    circle.style.fill = color;
    circle.style.animationDelay = `${150 + i * 45}ms`;
    circle.classList.add("radar-point");

    const tooltip = document.createElementNS(svgNS, "title");
    tooltip.textContent = `${data[i].label} : ${data[i].value} / ${maxValue}`;
    circle.appendChild(tooltip);

    svg.appendChild(circle);
  }
}

const data = [
  { label: "PV", value: 160 },
  { label: "Attaque", value: 110 },
  { label: "Défense", value: 65 },
  { label: "Vitesse", value: 30 },
  { label: "Déf. Spé", value: 110 },
  { label: "Atq. Spé", value: 65 },
];

const radarSvg = document.querySelector("#pokemon-radar");
createRadarChart(radarSvg, data);
