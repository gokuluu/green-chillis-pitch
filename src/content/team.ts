export type TeamMember = {
  name: string;
  role: string;
  client: string;
};

// Sourced from the internal team roster. Portraits are intentionally
// rendered as generic silhouettes (see Team.tsx) rather than photographs,
// per the revision brief — swap in real photos later without changing
// this data shape.
export const team: TeamMember[] = [
  { name: "Rahul Reddy", role: "Founder & Director", client: "Green Chillis" },
  { name: "Jonathan Pierre Boucard", role: "Chief Business Officer", client: "Green Chillis" },
  { name: "Anisha Subash", role: "Chief Marketing Officer", client: "Green Chillis" },
  { name: "Gokul Iyappan", role: "Operations Manager", client: "Green Chillis" },
  { name: "Sindhu", role: "Office Admin", client: "Green Chillis" },
  { name: "Pinky Gupta", role: "Counsellor", client: "Green Chillis" },
  { name: "Ragini Narayan", role: "Country Manager, India", client: "Rome Business School" },
  { name: "Hemanth Shetty", role: "Country Manager, India", client: "Steinbeis-Hochschule Schools of Next Practices" },
  { name: "Sivasankar R", role: "Country Manager, India", client: "Studely" },
  { name: "Fathima Reeha", role: "Client Relationship Manager", client: "Studely" },
  { name: "Ashwini", role: "Customer Support", client: "Studely" },
  { name: "Reshma", role: "Country Manager, India", client: "UCAM Catholic University of Murcia" },
  { name: "Gowntham Iyappan", role: "Counsellor", client: "Universidad CEU San Pablo" },
  { name: "Disha Raj", role: "Country Manager, India", client: "DSTI School of Engineering" },
  { name: "Shashank C K", role: "Country Manager, India", client: "Dusit Thani College" },
  { name: "Chandhan Mala", role: "Country Manager, India", client: "EAE Business School & UNIE University" },
  { name: "Nandini Bhaskar", role: "Country Manager, India", client: "EDC Paris Business School" },
];
