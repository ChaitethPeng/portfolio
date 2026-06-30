import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("123456", 10);

  await prisma.owner.upsert({
    where: { email: "pengchhaitith@gmail.com" },
    update: {},
    create: { email: "pengchhaitith@gmail.com", password, name: "PENG Chhatith" },
  });

  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "PENG Chhatith",
      title: "Full Stack Developer • Data Analyst • IT Lecturer",
      bio: "Lecturer and staff of the Faculty of Information Technology at the National University of Management. Instructor leader of Digital Full Stack course with strong interest in Java Spring Boot, UX/UI, React.js, Next.js, database systems, cloud computing and data analytics.",
      email: "pengchhaitith@gmail.com",
      phone: "+855 69 445 126",
      telegram: "@KD0805ct",
      address: "Phnom Penh, Cambodia",
      image: "/images/profile.png",
      facebook: "https://www.facebook.com/num.fit.info",
      linkedin: "",
      github: ""
    },
  });

  await prisma.study.createMany({
    data: [
      { school: "Hun Sen Kompong Phnom High School", degree: "High School", description: "General education foundation.", startYear: "", endYear: "2021", link: "" },
      { school: "National University of Management", degree: "Bachelor of Information Technology", description: "Graduated with GPA 3.4.", startYear: "2021", endYear: "2024", link: "https://numuniversity.com/" },
      { school: "Institute of Technology of Cambodia", degree: "Master Engineering of Data Science", description: "Graduate study focused on data science and engineering.", startYear: "2025", endYear: "Present", link: "" },
      { school: "Korea Software HRD Center", degree: "Advanced Course in Data Analytics Generation 12", description: "Advanced practical training in data analytics.", startYear: "2026", endYear: "Present", link: "https://www.kshrd.com.kh/" }
    ],
    skipDuplicates: true,
  });

  await prisma.skill.createMany({
    data: [
      { name: "Java Spring Boot", category: "Backend", icon: "Coffee", level: 90 },
      { name: "React.js", category: "Frontend", icon: "Atom", level: 88 },
      { name: "Next.js", category: "Frontend", icon: "Code2", level: 85 },
      { name: "UX/UI Design", category: "Design", icon: "Palette", level: 82 },
      { name: "Python", category: "Data", icon: "Braces", level: 84 },
      { name: "SQL Database", category: "Database", icon: "Database", level: 86 },
      { name: "Data Analytics", category: "Data", icon: "ChartNoAxesCombined", level: 83 }
    ],
    skipDuplicates: true,
  });
}

main().finally(async () => prisma.$disconnect());
