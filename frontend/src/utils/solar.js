// Pure math - no APIs. Calculates sun position and day/night terminator.

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

// Get Julian Date from JS Date
function toJulianDate(date) {
    return date.getTime() / 86400000 + 2440587.5;
}

// Calculate sun's geographic position (subsolar point)
export function getSunPosition(date = new Date()) {
    const jd = toJulianDate(date);
    const n = jd - 2451545.0; // Days since J2000.0
    const L = (280.460 + 0.9856474 * n) % 360; // Mean longitude
    const g = ((357.528 + 0.9856003 * n) % 360) * DEG; // Mean anomaly
    const lambda = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * DEG; // Ecliptic longitude
    const epsilon = 23.439 * DEG - 0.0000004 * DEG * n; // Obliquity
    const declination = Math.asin(Math.sin(epsilon) * Math.sin(lambda)) * RAD;
    // Equation of time (minutes)
    const eot = -7.655 * Math.sin(g) + 9.873 * Math.sin(2 * lambda + 3.5932 * DEG);
    const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const longitude = -(hours - 12) * 15 - eot / 4;
    return { latitude: declination, longitude: ((longitude + 540) % 360) - 180 };
}

// Generate terminator polygon (Day/Night shadow)
export function getNightPolygon(date = new Date(), resolution = 180) {
    const sun = getSunPosition(date);
    const coords = [];
    
    // Walk the terminator curve from West to East
    for (let i = 0; i <= resolution; i++) {
        const lng = -180 + (360 * i) / resolution;
        const hourAngle = (lng - sun.longitude) * DEG;
        // Terminator LAT where sun is on horizon
        const lat = Math.atan(-Math.cos(hourAngle) / Math.tan(sun.latitude * DEG)) * RAD;
        coords.push([lng, lat]);
    }
    
    // Determine which pole is in darkness
    const darkPole = sun.latitude > 0 ? -90 : 90;
    
    // Wrap around the dark pole to close the polygon
    coords.push([180, darkPole]);
    coords.push([-180, darkPole]);
    coords.push(coords[0]); // Close ring
    
    return {
        type: 'Feature',
        geometry: { type: 'Polygon', coordinates: [coords] }
    };
}

// Check if a lat/lng point is in daylight
export function isDaylight(lat, lng, date = new Date()) {
    const sun = getSunPosition(date);
    const dLng = (lng - sun.longitude) * DEG;
    const cosAngle = Math.sin(lat * DEG) * Math.sin(sun.latitude * DEG) +
        Math.cos(lat * DEG) * Math.cos(sun.latitude * DEG) * Math.cos(dLng);
    return cosAngle > -0.01; // Slight buffer for twilight
}
