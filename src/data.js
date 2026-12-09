export const states = ["All NER", "Meghalaya", "Assam", "Arunachal Pradesh", "Manipur", "Mizoram", "Nagaland", "Tripura", "Sikkim"];

export const sites = [
  { id:"SP-02", name:"Shillong – Jowai Corridor", state:"Meghalaya", district:"East Khasi Hills", risk:"High", rainfall:82, slope:31.5, elevation:1521, moisture:0.63, reports:4, lat:25.5788, lng:91.8933, updated:"07 Dec 2026, 10:45 IST" },
  { id:"SP-01", name:"Umiam – Shillong", state:"Meghalaya", district:"Ri-Bhoi", risk:"Moderate", rainfall:54, slope:24.2, elevation:980, moisture:0.48, reports:2, lat:25.6655, lng:91.9000, updated:"07 Dec 2026, 10:30 IST" },
  { id:"SP-03", name:"Jowai – Amlarem", state:"Meghalaya", district:"West Jaintia Hills", risk:"Moderate", rainfall:47, slope:22.8, elevation:1120, moisture:0.44, reports:1, lat:25.4500, lng:92.2000, updated:"07 Dec 2026, 10:20 IST" },
  { id:"AS-01", name:"Dima Hasao – Haflong", state:"Assam", district:"Dima Hasao", risk:"Moderate", rainfall:39, slope:19.4, elevation:680, moisture:0.39, reports:3, lat:25.1700, lng:93.0176, updated:"07 Dec 2026, 09:50 IST" },
  { id:"AR-01", name:"Itanagar – Naharlagun", state:"Arunachal Pradesh", district:"Papum Pare", risk:"Low", rainfall:18, slope:12.2, elevation:440, moisture:0.24, reports:0, lat:27.0844, lng:93.6053, updated:"07 Dec 2026, 09:40 IST" },
  { id:"MN-01", name:"Imphal – Kangchup", state:"Manipur", district:"Imphal West", risk:"Low", rainfall:12, slope:10.5, elevation:790, moisture:0.21, reports:0, lat:24.8170, lng:93.9368, updated:"07 Dec 2026, 09:25 IST" },
  { id:"MZ-01", name:"Aizawl – Sairang", state:"Mizoram", district:"Aizawl", risk:"Low", rainfall:21, slope:15.1, elevation:1018, moisture:0.29, reports:1, lat:23.7271, lng:92.7176, updated:"07 Dec 2026, 09:10 IST" },
  { id:"NL-01", name:"Kohima – Dimapur", state:"Nagaland", district:"Kohima", risk:"Moderate", rainfall:32, slope:21.1, elevation:1260, moisture:0.37, reports:1, lat:25.6751, lng:94.1086, updated:"07 Dec 2026, 08:55 IST" },
  { id:"TR-01", name:"Agartala – Jampui Hills", state:"Tripura", district:"North Tripura", risk:"Low", rainfall:9, slope:8.8, elevation:720, moisture:0.18, reports:0, lat:23.8350, lng:91.3660, updated:"07 Dec 2026, 08:40 IST" }
];

export const initialAlerts = [
  { id:"AL-2607", site:"Shillong – Jowai Corridor", state:"Meghalaya", severity:"High", time:"10:45 IST", evidence:"Heavy rainfall · steep slope", status:"Active" },
  { id:"AL-2606", site:"Umiam – Shillong", state:"Meghalaya", severity:"Moderate", time:"09:40 IST", evidence:"Elevated 24h rainfall", status:"Active" },
  { id:"AL-2605", site:"Dima Hasao – Haflong", state:"Assam", severity:"Moderate", time:"09:20 IST", evidence:"Rainfall increase · terrain", status:"Acknowledged" },
  { id:"AL-2604", site:"Jowai – Amlarem", state:"Meghalaya", severity:"Moderate", time:"08:55 IST", evidence:"72h rainfall accumulation", status:"Active" },
  { id:"AL-2603", site:"Aizawl – Sairang", state:"Mizoram", severity:"Low", time:"08:10 IST", evidence:"Routine monitoring", status:"Resolved" }
];

export const rainfall = [
  {time:"00:00", rain:8}, {time:"03:00", rain:12}, {time:"06:00", rain:19},
  {time:"09:00", rain:31}, {time:"12:00", rain:48}, {time:"15:00", rain:43},
  {time:"18:00", rain:27}, {time:"21:00", rain:16}
];