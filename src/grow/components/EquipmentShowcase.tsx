import { ArrowUpRight, CloudRain, Cpu, Sun } from "lucide-react";
import Section from "./Section";
import { growAsset } from '../assets';

const photos = [
  // {
  //   id: "gallery",
  //   label: "ENCLOSURE DESIGN",
  //   title: "Weather station blueprint",
  //   description:
  //     "Explore six views of the enclosure, including the internal layout and exploded assembly.",
  //   file: "station-blueprint.webp",
  //   alt: "Technical sheet with six views of the GROW weather station enclosure",
  // },
  {
    id: "equipment",
    label: "FIELD PROTOTYPE",
    title: "From sensors to solar power",
    description:
      "See how the field station brings together its sensors, solar power supply, and ESP32 electronics.",
    file: "station-assembly.png",
    alt: "Annotated GROW prototype showing the sensor mast, solar panel, and electronics enclosure",
  },
];

export default function EquipmentShowcase() {
  return photos.map((photo) => {
    const src = growAsset(`photos/${photo.file}`);

    return (
      <Section
        key={photo.id}
        id={photo.id}
        label={photo.label}
        title={photo.title}
        description={photo.description}
        action={
          <a className="button export" href={src} target="_blank" rel="noreferrer">
            Open full image <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        }
      >
        <figure className={`equipment-feature equipment-${photo.id}`}>
          <img src={src} alt={photo.alt} loading="lazy" />

          {photo.id === "equipment" && (
            <figcaption>
              <span>
                <CloudRain size={16} aria-hidden="true" /> Weather sensors
              </span>
              <span>
                <Sun size={16} aria-hidden="true" /> Solar power
              </span>
              <span>
                <Cpu size={16} aria-hidden="true" /> ESP32 and Wi-Fi
              </span>
            </figcaption>
          )}
        </figure>
      </Section>
    );
  });
}
