/** Lazy-loaded project screenshots (not bundled on initial page load). */

const digidineGlob = import.meta.glob(
  "../assets/images/projects/digidine/*.webp",
  { import: "default" }
);

const agroveGlob = import.meta.glob(
  "../assets/images/projects/agrove/*.webp",
  { import: "default" }
);

const carInsuranceGlob = import.meta.glob(
  "../assets/images/projects/car-insurance/*.webp",
  { import: "default" }
);

const GALLERY_BY_ID = {
  digidine: digidineGlob,
  agrove: agroveGlob,
  car_insurance: carInsuranceGlob,
};

const sortKeys = (keys) =>
  [...keys].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const preferWebpKeys = (keys) => sortKeys(keys);

export async function loadProjectGallery(projectId) {
  const glob = GALLERY_BY_ID[projectId];
  if (!glob) return [];

  const keys = preferWebpKeys(Object.keys(glob));
  const urls = await Promise.all(keys.map((key) => glob[key]()));

  if (projectId === "car_insurance") return urls.slice(1);
  return urls;
}
