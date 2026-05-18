export type ProjectCategory = "ux-ui" | "branding";

export interface Project {
  id: string;
  title: string;
  tag: string;
  category: ProjectCategory;
  image: string;
  aspectRatio?: "landscape" | "portrait" | "square";
}

export const projects: Project[] = [
  {
    id: "giflty",
    title: "Giflty",
    tag: "Mobile App",
    category: "ux-ui",
    image: "/projects/giflty.png",
    aspectRatio: "landscape",
  },
  {
    id: "summit-health",
    title: "Summit Health + CityMD",
    tag: "Responsive Web",
    category: "ux-ui",
    image: "/projects/summit-health.png",
    aspectRatio: "landscape",
  },
  {
    id: "olive",
    title: "Olive",
    tag: "Healthcare App",
    category: "ux-ui",
    image: "/projects/olive.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "huong-xuan",
    title: "Huong Xuan",
    tag: "Restaurant Website",
    category: "ux-ui",
    image: "/projects/huong-xuan.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "flair-airlines",
    title: "Flair Airlines",
    tag: "Mobile App",
    category: "ux-ui",
    image: "/projects/flair-airlines.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "maynooth",
    title: "Maynooth",
    tag: "Web Design",
    category: "ux-ui",
    image: "/projects/maynooth.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "branding-01",
    title: "University of Tulsa",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-01.png",
    aspectRatio: "portrait",
  },
  {
    id: "branding-02",
    title: "Wife's Kimchi",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-02.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "branding-03",
    title: "Dr. Thinh Care",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-03.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "branding-04",
    title: "Brand Identity",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-04.jpg",
    aspectRatio: "landscape",
  },
  {
    id: "branding-05",
    title: "Product Design",
    tag: "Packaging",
    category: "branding",
    image: "/branding/branding-05.jpg",
    aspectRatio: "landscape",
  },
];
