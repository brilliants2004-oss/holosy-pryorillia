export const office = {
  lat: 48.8701745,
  lon: 34.4843826,
  youtube: "https://www.youtube.com/@golosi.prioryllia",
  googleMap: "https://www.google.com/maps/d/viewer?mid=1CwOTJeyvjhUYdwfY-UQ7XqFw1TuBD98",
};

export function officeEmbed(): string {
  const { lat, lon } = office;
  const padLat = 0.008;
  const padLon = 0.012;
  const bbox = [lon - padLon, lat - padLat, lon + padLon, lat + padLat].join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}
