export type Capability = {
  title: string;
  shortDescription: string;
};

export type CapabilityGroup = {
  id: string;
  group: string;
  detailedDescription: string;
  items: Capability[];
  sourceUrl: string;
};

// Sourced verbatim (lightly retitled) from the three live service pages at
// greenchillis.com — Strategic Market Expansion and Entry, Student Recruitment
// Solutions, and Targeted Branding and Marketing Campaigns.
export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "market-expansion-entry",
    group: "Strategic Market Expansion and Entry",
    detailedDescription:
      "Green Chillis excels in facilitating international educational institutions to successfully penetrate the Indian and South Asian markets — a blend of meticulous market research, deep customer understanding, and thorough competitor analysis.",
    sourceUrl: "https://www.greenchillis.com/strategic-market-expansion-and-entry",
    items: [
      { title: "Market Research", shortDescription: "Detailed analysis of market trends, demographic data, and consumer behavior in the Indian and South Asian education sectors." },
      { title: "Competitor Analysis", shortDescription: "Comprehensive study of existing educational institutions in the market, their offerings, strengths, weaknesses, and market positioning." },
      { title: "Local Regulatory Compliance", shortDescription: "Green Chillis manages local taxation needs, payroll services, banking activities, and annual financial statements as per client preference." },
      { title: "Entry Strategy Development", shortDescription: "Crafting tailored entry strategies based on the gathered data, including timing, location, and initial offerings." },
      { title: "Partnership and Alliance Building", shortDescription: "Identifying and establishing relationships with local educational institutions, businesses, and government bodies." },
    ],
  },
  {
    id: "student-recruitment",
    group: "Student Recruitment Solutions",
    detailedDescription:
      "Comprehensive recruitment solutions designed to leverage the immense potential of the Indian Overseas Education market.",
    sourceUrl: "https://www.greenchillis.com/student-recruitment-solutions",
    items: [
      { title: "Development of Agent Networks", shortDescription: "Identifying and partnering with the most effective and reputable agents to ensure a wide and efficient student reach." },
      { title: "Strategic Recruitment Planning", shortDescription: "Developing robust strategies for student outreach, leveraging both digital and traditional channels, tailored to resonate with the Indian audience." },
      { title: "Admissions Process Optimization", shortDescription: "Streamlining and managing the admissions process to align with local expectations and practices, ensuring a smooth experience for prospective students." },
      { title: "Market-Specific Branding", shortDescription: "Crafting recruitment materials and messaging that effectively communicate the institution's values and appeal specifically to the Indian demographic." },
      { title: "Feedback Analysis for Continuous Improvement", shortDescription: "A systematic approach to follow-up and feedback collection, enabling continuous refinement of recruitment strategies." },
      { title: "Agent Training and Development", shortDescription: "Comprehensive training to agents to ensure they represent the institution's brand and values accurately and effectively." },
    ],
  },
  {
    id: "branding-marketing",
    group: "Targeted Branding and Marketing Campaigns",
    detailedDescription:
      "In the competitive landscape of the Indian Subcontinent's educational market, Green Chillis offers a robust suite of branding and marketing services, uniquely tailored to the specific needs of international educational institutions.",
    sourceUrl: "https://www.greenchillis.com/targeted-branding-and-marketing",
    items: [
      { title: "Strategic Brand Development", shortDescription: "Creating a cohesive and appealing brand strategy that resonates with the target market while staying true to the institution's core values and vision." },
      { title: "Digital Marketing Expertise", shortDescription: "Utilizing digital platforms including social media, search engines, and educational portals to maximize reach and engagement with potential students." },
      { title: "Effective Offline Marketing Initiatives", shortDescription: "Engaging potential students through print media, educational fairs, seminars, and local events to build a comprehensive brand presence." },
      { title: "Data-Driven Analytics and Performance Tracking", shortDescription: "Advanced analytics to track marketing campaign performance, enabling data-driven decisions for ongoing strategy refinement." },
      { title: "Regular Updates and Reports", shortDescription: "Regular updates and detailed reports on market trends and insights, enabling informed decision-making for marketing strategies." },
      { title: "Agent Training and Development", shortDescription: "Comprehensive training to agents to ensure they represent the institution's brand and values accurately and effectively." },
    ],
  },
];
