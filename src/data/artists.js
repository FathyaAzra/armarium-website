
import Papa from "papaparse";

const ARTIST_SHEET =
  "https://docs.google.com/spreadsheets/d/1bMBYdLu6yGVbSucXXHBA-H7wUiKzgVYF-bZJufZl5No/export?format=csv&gid=0";

export async function getArtists() {
  const response = await fetch(ARTIST_SHEET);

  if (!response.ok) {
    throw new Error("Failed to fetch artist data");
  }

  const csv = await response.text();

  const result = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  return result.data;
}