
import event from "../../assets/classroom6.jpeg";

// Special Session Images
const specialSessionImages = Object.values(
  import.meta.glob(
    "../../assets/special-session/*.{jpg,jpeg,png,webp}",
    {
      eager: true,
      import: "default",
    }
  )
);

// Institute Event Images
const eventImages = Object.values(
  import.meta.glob(
    "../../assets/events/*.{jpg,jpeg,png,webp}",
    {
      eager: true,
      import: "default",
    }
  )
);

// Beautiful Campus Images
const campusImages = Object.values(
  import.meta.glob(
    "../../assets/campus/*.{jpg,jpeg,png,webp}",
    {
      eager: true,
      import: "default",
    }
  )
);

export const gallery = [
  {
    id: 1,
    title: "Glance at Our Beautiful Campus",
    description:
      "Explore our beautiful campus, modern facilities and learning environment.",
    category: "Our Campus",
    cover: campusImages[0],
    images: campusImages,
  },
  {
    id: 2,
    title: "Institute Events",
    description: "Special celebrations and memorable experiences.",
    category: "Events",
    cover: eventImages[0] || event,
    images: eventImages.length ? eventImages : [event],
  },
  {
    id: 3,
    title: "Our Special Sessions",
    description:
      "Memorable moments from our special learning sessions.",
    category: "Special Sessions",
    cover: specialSessionImages[0],
    images: specialSessionImages,
  },
];
