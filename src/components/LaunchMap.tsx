/** Cities placed by latitude and longitude on a simplified coastline. */
const px = (lon: number) => Math.round((lon - 77.8) * 100);
const py = (lat: number) => Math.round((18.3 - lat) * 103);

const CITIES = [
  { name: "Vijayawada", lat: 16.51, lon: 80.65, first: true, dx: 14, dy: -8 },
  { name: "Guntur", lat: 16.31, lon: 80.44, first: true, dx: 6, dy: 30 },
  { name: "Narasaraopet", lat: 16.23, lon: 80.05, dx: -12, dy: 6, end: true },
  { name: "Hyderabad", lat: 17.39, lon: 78.49, dx: 14, dy: 6 },
  { name: "Visakhapatnam", lat: 17.69, lon: 83.22, dx: -14, dy: 0, end: true },
  { name: "Tirupati", lat: 13.63, lon: 79.42, dx: -14, dy: 6, end: true },
];

export function LaunchMap() {
  return (
    <svg
      className="map"
      viewBox="0 0 630 515"
      role="img"
      aria-label="Map: starting in Vijayawada and Guntur, with Hyderabad, Visakhapatnam, Tirupati and Narasaraopet planned next"
    >
      <path
        className="map-sea"
        d="M630 0 550 62 447 139 395 201 340 242 300 263 258 258 230 319 225 381 235 453 250 515H630Z"
      />
      <text className="map-sea-label" x="430" y="370">Bay of Bengal</text>
      <circle className="map-ring" cx="275" cy="195" r="52" />
      {CITIES.map((c) => (
        <g key={c.name} className={c.first ? "map-first" : undefined}>
          <circle cx={px(c.lon)} cy={py(c.lat)} r={c.first ? 9 : 6} />
          <text x={px(c.lon) + c.dx} y={py(c.lat) + c.dy} textAnchor={c.end ? "end" : "start"}>
            {c.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
