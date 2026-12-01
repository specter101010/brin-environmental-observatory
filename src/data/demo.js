// This dataset is generated in the browser for presentation only.
// It contains no measurements from BRIN/UNSRI devices.
export const demoDevices = [
  { id: 'station-1', deviceId: '1', name: 'Alat Bukit', topic: 'demo/aqms/bukit', active: true, image: '' },
  { id: 'station-2', deviceId: '2', name: 'Alat Indralaya', topic: 'demo/aqms/indralaya', active: true, image: '' },
];

const round = (n, digits = 1) => Number(n.toFixed(digits));
const noise = (step, seed) => Math.sin(step * 1.317 + seed * 7.47) * 0.58 + Math.sin(step * 0.173 + seed * 2.14) * 0.42;

export function demoRows(deviceId = '1', now = Date.now()) {
  const seed = String(deviceId) === '2' ? 2 : 1;
  const end = Math.floor(now / 900000) * 900000;
  const startDate = new Date(end);
  startDate.setUTCMonth(startDate.getUTCMonth() - 3);
  const start = startDate.getTime();
  const rows = [];
  // Hourly history for three calendar months, with a 15-minute recent window.
  for (let time = end; time >= start; time -= time >= end - 24 * 3600000 ? 900000 : 3600000) {
    const step = Math.floor(time / 900000);
    const localHour = new Date(time + 7 * 3600000).getUTCHours();
    const daytime = Math.max(0, Math.sin((localHour - 6) * Math.PI / 12));
    const rush = Math.max(0, Math.sin((localHour - 6) * Math.PI / 5));
    const swell = Math.max(0, Math.sin(step * 0.011 + seed * 4)) ** 8;
    const n = noise(step, seed);
    const dust = Math.max(3, (seed === 1 ? 17 : 12) + rush * (seed === 1 ? 12 : 6) + swell * 13 + n * 3);
    const co = Math.max(0.05, (seed === 1 ? 0.56 : 0.36) + rush * 0.44 + swell * 0.28 + n * 0.1);
    const co2 = Math.round((seed === 1 ? 435 : 411) + rush * 67 + swell * 41 + n * 14);
    const nh3 = Math.max(0.05, (seed === 1 ? 0.75 : 0.53) + swell * 0.46 + n * 0.13);
    const voc = (seed === 1 ? 92 : 106) - rush * 16 - swell * 14 + n * 7;
    rows.push({
      id: `sim-${seed}-${time}`, device_id: seed, timestamp: new Date(time).toISOString(),
      wind_speed_ms: round(Math.max(0.1, (seed === 1 ? 1.8 : 2.5) + daytime * 1.3 + n * 0.5)),
      suhu_dht: round((seed === 1 ? 27.7 : 27.1) + daytime * 4.5 + n * 0.5),
      tekanan_bmp: round(1008.8 + (seed === 1 ? 0 : 0.9) + Math.sin(step * 0.012) * 2.3 + n * 0.3),
      voc_value: round(import.meta.env?.VITE_VOC_MODE === 'tvoc' ? 165 - voc + 90 : Math.max(12, voc)),
      co_ppm: round(co, 2), co2_ppm: co2, nh3_ppm: round(nh3, 2), dust_ppm: round(dust, 2),
      iaq_category: dust > 38 || co > 1.3 ? 'Buruk' : dust > 27 || co > 0.95 ? 'Sedang' : 'Baik',
      latitude: null, longitude: null,
    });
  }
  return rows;
}
