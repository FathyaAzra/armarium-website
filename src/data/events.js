
import Papa from "papaparse";

const EVENT_SHEET =
  "https://docs.google.com/spreadsheets/d/1tSCTgHH1wwcO3tpIbshoQOOJuzCGMTACJPmzoGo2uOo/export?format=csv&gid=0";

export async function getEvents() {
  const response = await fetch(EVENT_SHEET);

  if (!response.ok) {
    throw new Error("Failed to fetch event data");
  }
  const csv = await response.text();
  const result = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
  });
  return result.data.reverse();
}
