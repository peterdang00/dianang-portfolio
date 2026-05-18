export type ProjectCategory = "ux-ui" | "branding";

export interface ProjectSection {
  title: string;
  description?: string;
  image?: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  category: ProjectCategory;
  image: string;
  description: string;
  role: string;
  client: string;
  duration: string;
  tools?: string[];
  challenge?: string;
  solution?: string;
  outcome?: string;
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    id: "rebranding",
    title: "Summit Health + CityMD",
    tag: "Brand Design",
    category: "ux-ui",
    image: "/projects/summit-health.png",
    description:
      "From playing a central role in pandemic care to growing to serve patients in new places, Summit Health and CityMD have evolved since their merger in 2019. In 2022, they unveiled a new brand identity to symbolize their union.",
    role: "Brand Design, Visual Design",
    client: "Summit Health + CityMD",
    duration: "8 months",
    challenge:
      "Create a unified brand identity that represents the merger of Summit Health and CityMD while conveying accessibility, expertise, and a commitment to patient-centered care.",
    solution:
      "Designed a comprehensive brand system including a new symbol made of four intersecting arrows representing a beacon of care, a refined color palette, typography system using Cera Pro, and photography guidelines emphasizing authenticity and diversity.",
    sections: [
      { title: "Logo System", image: "/projects/rebranding/logo.png", description: "Our symbol, made up of four intersecting arrows, represents a beacon of care. It reinforces commitment to leading the way towards patient-centered care." },
      { title: "Color Usage", image: "/projects/rebranding/colors.png", description: "Distinct primary colors for Summit Health and CityMD, creating brand recognition while maintaining unity." },
      { title: "Typography", image: "/projects/rebranding/typography.png", description: "Cera Pro uses elementary shapes that bring simplicity, elegance and warmth to communications across all touchpoints." },
      { title: "Photography", image: "/projects/rebranding/photography.png", description: "Warm color, ambient light, and eye-level perspective shots reflecting diversity, equity and inclusion." },
      { title: "Iconography", image: "/projects/rebranding/iconography.png", description: "Consistent linear style pictorial and functional icons built from simple geometric shapes." },
      { title: "Branding Usage", image: "/projects/rebranding/branding-usage.png", description: "Presentation decks, connected advertising, and signage applications." },
    ],
  },
  {
    id: "summit-health",
    title: "Summit Health + CityMD",
    tag: "Responsive Web",
    category: "ux-ui",
    image: "/projects/summit-health.png",
    description:
      "Features collaboratively worked on for Summit Health + CityMD's digital platform, enhancing patient experience across web and mobile.",
    role: "UI/UX Designer",
    client: "Summit Health + CityMD",
    duration: "Ongoing",
    sections: [
      { title: "Sign in with Biometrics", image: "/projects/summit-health-detail/biometrics.png", description: "Enhancement feature enabling secure biometric authentication. Duration: 3 weeks." },
      { title: "Schedule with Providers", image: "/projects/summit-health-detail/scheduling.png", description: "Redesigned and enhanced provider scheduling experience. Duration: 2+ months." },
      { title: "Pre-registration", image: "/projects/summit-health-detail/pre-registration.png", description: "New feature streamlining the pre-registration flow. Duration: 2 months." },
      { title: "Virtual Urgent Care Chat", image: "/projects/summit-health-detail/virtual-care.png", description: "New virtual care feature for urgent consultations. Duration: 1 week." },
      { title: "Messaging (MVP)", image: "/projects/summit-health-detail/messaging.png", description: "New messaging feature for communication with providers and staff. Duration: 3+ months." },
    ],
  },
  {
    id: "olive",
    title: "Olive",
    tag: "Healthcare App",
    category: "ux-ui",
    image: "/projects/olive.jpg",
    description:
      "A web-based project that provides tools to help people with spinal problems exercise, reduce pain symptoms, and maintain a normal lifestyle.",
    role: "UX Research, UI Designer",
    client: "Olive",
    duration: "7 months",
    tools: ["Adobe XD", "Illustrator", "Photoshop", "Optimal Sort", "Miro", "InVision", "Marvel"],
    challenge:
      "Back pain is a global problem in terms of disability and financial costs. Many people are seeking ways to improve their spinal health but lack accessible, user-friendly tools.",
    solution:
      "After user research, designed three core components: exercise browsing for specific pain areas, medical records tracking, and appointment booking with reminders.",
    sections: [
      { title: "Approach", image: "/projects/olive-detail/approach.png", description: "Deep research into the topic, distilling findings into design objectives, then ideating, sketching, testing, and revising." },
      { title: "Fidelity Progress", image: "/projects/olive-detail/fidelity.png", description: "From low-fidelity pencil sketches through mid-fidelity wireframes to high-fidelity designs with graphic elements and fonts." },
      { title: "Testing & Revisions", image: "/projects/olive-detail/testing.png", description: "Iterative usability and preference testing with real participants, leading to refined document management and readability." },
      { title: "Final Design", image: "/projects/olive-detail/final-design.png", description: "Exercise browsing, medical record storage, and appointment booking with confirmation reminders." },
    ],
  },
  {
    id: "huong-xuan",
    title: "Huong Xuan",
    tag: "Restaurant Website",
    category: "ux-ui",
    image: "/projects/huong-xuan.jpg",
    description:
      "Huong Xuan is a long-standing brand of candy fruit for over 40 years. This project redesigned the website, updated branding colors, and created a new vision for the brand.",
    role: "Brand Design, Web Design, UX Research, Visual Design",
    client: "Huong Xuan",
    duration: "3 weeks",
    challenge:
      "New customers stayed on the website for less than 1 minute. The main drop-off reason was unattractive content and difficult product browsing. Most people preferred going to the store.",
    solution:
      "Redesigned branding identity for consistency (packaging, logo, label) and revamped the entire website with a better hierarchy system focused on user-centered design.",
    outcome:
      "Conversion rate increased by 12%. Returned customers increased by 5%. Average customer satisfaction was 4.5/5.",
    sections: [
      { title: "Logo & Packaging Redesign", image: "/projects/huong-xuan-detail/redesign-logo.png", description: "Refreshed logo, labels, and packaging design — old versus new comparison." },
      { title: "Moodboard", image: "/projects/huong-xuan-detail/moodboard.png", description: "Visual direction establishing color palette and overall brand aesthetic." },
      { title: "Wireframing", image: "/projects/huong-xuan-detail/wireframe.png", description: "Information architecture and wireframe explorations for the website structure." },
      { title: "Design Solution", image: "/projects/huong-xuan-detail/final-design.png", description: "Homepage, product categories, and detailed product pages with improved hierarchy and browsing." },
    ],
  },
  {
    id: "flair-airlines",
    title: "Flair Airlines",
    tag: "Mobile App",
    category: "ux-ui",
    image: "/projects/flair-airlines.jpg",
    description:
      "A case study understanding user experience problems in Flair Airlines' mobile web and designing more accessible, user-friendly interfaces.",
    role: "UX Research, Visual Design, Prototyping",
    client: "Flair Airlines (Potential)",
    duration: "2 weeks",
    challenge:
      "Flair's mobile web had many usability issues including a complicated and inaccurate booking process and unclear design language.",
    solution:
      "Identified two main negative UX components — complex user flow and lacking design consistency. Shortened booking from 9 screens to 6, integrated features, eliminated excess text, and built a clear hierarchy system.",
    sections: [
      { title: "User Research", image: "/projects/flair-detail/user-research.png", description: "Market research identifying pain points in the existing booking experience." },
      { title: "User Flow Redesign", image: "/projects/flair-detail/user-flow.png", description: "Streamlined from 9 screens to 6: Search, Results, Personalise, Passenger Details, Select Seat, Payment." },
      { title: "Screen Designs", image: "/projects/flair-detail/screens.png", description: "Individual screen designs with clear hierarchy and reduced text." },
      { title: "Visual Redesign", image: "/projects/flair-detail/visual-redesign.png", description: "Before and after comparison addressing the lack of design consistency." },
      { title: "Final Design", image: "/projects/flair-detail/final-design.jpg", description: "Complete redesigned mobile booking experience." },
    ],
  },
  {
    id: "maynooth",
    title: "Maynooth",
    tag: "Web Design",
    category: "ux-ui",
    image: "/projects/maynooth.jpg",
    description:
      "Maynooth Furniture is a new business selling affordable high-end design furniture made in Ireland. The goal was to highlight the online home shopping user experience.",
    role: "UX Research, Visual Design, Prototyping",
    client: "Maison Group",
    duration: "2 weeks",
    challenge:
      "How might we design a strong system that helps shoppers browse products faster, have them delivered on time, and be satisfied with their purchases?",
    solution:
      "Built strong information architecture for quick browsing, enabled 3D product viewing in the shopper's room, and displayed clear delivery/assembly information.",
    sections: [
      { title: "Overview", image: "/projects/maynooth-detail/overview.png", description: "Full website design showcasing the e-commerce experience." },
      { title: "Search Experience", image: "/projects/maynooth-detail/search.png", description: "Intuitive search interface critical for user retention as a new market player." },
      { title: "View in My Room", image: "/projects/maynooth-detail/view-in-room.png", description: "AR feature auto-sizing furniture images to scale, removing guesswork about fit." },
      { title: "Maynooth Assembler", image: "/projects/maynooth-detail/assembler.png", description: "Self-assembly or service request options with instructions on the product details page." },
    ],
  },
  {
    id: "branding-01",
    title: "University of Tulsa",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-01.png",
    description: "Brand identity design for the University of Tulsa.",
    role: "Brand Designer",
    client: "University of Tulsa",
    duration: "",
    sections: [
      { title: "Brand Identity", image: "/branding/branding-01.png" },
    ],
  },
  {
    id: "branding-02",
    title: "Wife's Kimchi",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-02.jpg",
    description: "Brand identity and packaging design for Wife's Kimchi.",
    role: "Brand Designer",
    client: "Wife's Kimchi",
    duration: "",
    sections: [
      { title: "Brand Identity", image: "/branding/branding-02.jpg" },
    ],
  },
  {
    id: "branding-03",
    title: "Dr. Thinh Care",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-03.jpg",
    description: "Brand identity design for Dr. Thinh Care.",
    role: "Brand Designer",
    client: "Dr. Thinh Care",
    duration: "",
    sections: [
      { title: "Brand Identity", image: "/branding/branding-03.jpg" },
    ],
  },
  {
    id: "branding-04",
    title: "Brand Identity",
    tag: "Branding",
    category: "branding",
    image: "/branding/branding-04.jpg",
    description: "Brand identity and visual design project.",
    role: "Brand Designer",
    client: "",
    duration: "",
    sections: [
      { title: "Brand Identity", image: "/branding/branding-04.jpg" },
    ],
  },
  {
    id: "branding-05",
    title: "Product Design",
    tag: "Packaging",
    category: "branding",
    image: "/branding/branding-05.jpg",
    description: "Product packaging and design.",
    role: "Brand Designer",
    client: "",
    duration: "",
    sections: [
      { title: "Product Design", image: "/branding/branding-05.jpg" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.id);
}
