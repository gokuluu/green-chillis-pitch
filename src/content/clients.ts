export type Client = {
  id: string;
  name: string;
  logoUrl: string | null;
  description: string;
  publicApproval: boolean;
};

// Sourced from the live Clients page: https://www.greenchillis.com/clients
// Logo files supplied directly and stored locally under public/clients/.
export const clients: Client[] = [
  {
    id: "eae",
    name: "EAE Business School",
    logoUrl:
      "/clients/eae.avif",
    description:
      "Located in Madrid and Barcelona, EAE Business School is a prestigious institution focusing on business education, equipping students with skills for the global business world.",
    publicApproval: true,
  },
  {
    id: "edc-paris",
    name: "EDC Paris Business School",
    logoUrl:
      "/clients/edc.avif",
    description:
      "Renowned for its business and management programs, EDC Paris Business School provides an innovative learning environment to nurture future business leaders and entrepreneurs.",
    publicApproval: true,
  },
  {
    id: "eslsca",
    name: "ESLSCA Business School",
    logoUrl:
      "/clients/eslsca.avif",
    description:
      "ESLSCA Business School in Paris offers a variety of business-related courses, emphasizing practical learning and global business perspectives.",
    publicApproval: true,
  },
  {
    id: "rome-business-school",
    name: "Rome Business School",
    logoUrl:
      "/clients/rbs.avif",
    description:
      "Focused on creating a dynamic and internationally-oriented educational environment, Rome Business School offers diverse business programs and a global perspective.",
    publicApproval: true,
  },
  {
    id: "sup-de-luxe",
    name: "Sup de Luxe",
    logoUrl:
      "/clients/sdl.avif",
    description:
      "An institute specializing in luxury marketing, Sup de Luxe offers comprehensive programs in luxury brand management and marketing, catering to the evolving needs of the luxury sector.",
    publicApproval: true,
  },
  {
    id: "sports-management-school",
    name: "Sports Management School",
    logoUrl:
      "/clients/sms.avif",
    description:
      "This specialized school focuses on sports management education, providing students with the expertise to succeed in the sports industry.",
    publicApproval: true,
  },
  {
    id: "steinbeis",
    name: "Steinbeis Next",
    logoUrl:
      "/clients/steinbeis.avif",
    description:
      "Steinbeis provides innovative education in business and entrepreneurship, emphasizing hands-on experience and global business competencies.",
    publicApproval: true,
  },
  {
    id: "unie",
    name: "Universidad UNIE",
    logoUrl:
      "/clients/unie.avif",
    description:
      "Universidad UNIE offers a range of academic programs, with a focus on providing quality education and fostering student development.",
    publicApproval: true,
  },
  {
    id: "studely",
    name: "Studely",
    logoUrl:
      "/clients/studely.avif",
    description:
      "Studely provides visa-compliant financial solutions for international students, including blocked accounts, insurance, and monthly fund disbursement services.",
    publicApproval: true,
  },
  {
    id: "dsti",
    name: "Data ScienceTech Institute (DSTI)",
    logoUrl:
      "/clients/dsti.avif",
    description:
      "DSTI is a private higher education institution specializing in STEM education in France, particularly data science and artificial intelligence. Established in 2015, DSTI trains future data experts equipped to tackle challenges in the digital era.",
    publicApproval: true,
  },
  {
    id: "dusit-thani",
    name: "Dusit Thani College",
    logoUrl:
      "/clients/dusit-thani.avif",
    description:
      "Dusit Thani College stands as Thailand's pioneering institution dedicated to hospitality and culinary education, situated in Bangkok adjacent to the Dusit Princess Srinakarin Hotel, offering both Thai and international degree programs.",
    publicApproval: true,
  },
  {
    id: "ucam",
    name: "UCAM — Universidad Católica San Antonio de Murcia",
    logoUrl: "/clients/ucam.avif",
    description:
      "A private Spanish Catholic university based in Murcia, offering a wide range of undergraduate and postgraduate programs across health sciences, sport, engineering and business.",
    publicApproval: true,
  },
];
