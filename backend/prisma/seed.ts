import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const planItems = [
  { title: "Planning Advice", description: "General planning advice for your project." },
  { title: "Pre-application", description: "Pre-application guidance before lodging with council." },
  { title: "Planning Reports", description: "Preparation of planning reports and assessments." },
  { title: "Project Management", description: "End-to-end management of the planning process." },
  { title: "Due Diligence", description: "Site and planning due diligence." },
  { title: "Strategic Planning", description: "Strategic planning advice for long-term outcomes." },
  { title: "Planning Permit", description: "Planning permit applications and approvals." },
  { title: "Tracking Work Progress", description: "Ongoing tracking of application progress." },
];

const developmentItems = [
  { title: "Strategic Advice", description: "Strategic advice for land development." },
  { title: "Pre-investment", description: "Pre-investment analysis and advice." },
  { title: "Growth Prospects Reports", description: "Reports on growth prospects for a site or region." },
  { title: "Project Key Milestones and Plans", description: "Key milestone planning for development projects." },
  { title: "Due Diligence", description: "Development due diligence." },
  { title: "Strategic Development of Works", description: "Strategic planning of development works." },
  { title: "Development Compliance", description: "Ensuring development complies with requirements." },
  { title: "Tracking Work Progress", description: "Ongoing tracking of development progress." },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@pndservices.com.au";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash, name: "Site Admin" },
  });

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteName: "PnD Services",
      tagline: "Plan & Development Services",
      contactEmail: "assist@pndservices.com.au",
    },
  });

  await prisma.serviceItem.deleteMany();
  await prisma.serviceItem.createMany({
    data: [
      ...planItems.map((item, i) => ({ ...item, category: "PLAN" as const, order: i })),
      ...developmentItems.map((item, i) => ({ ...item, category: "DEVELOPMENT" as const, order: i })),
    ],
  });

  await prisma.article.upsert({
    where: { slug: "welcome-to-pnd-services" },
    update: {},
    create: {
      title: "Welcome to PnD Services",
      slug: "welcome-to-pnd-services",
      excerpt: "An introduction to our planning and land development services.",
      body: "This is a sample resource article. Edit or replace it from the dashboard.",
      published: true,
      publishedAt: new Date(),
    },
  });

  await prisma.project.upsert({
    where: { slug: "sample-project" },
    update: {},
    create: {
      title: "Sample Project",
      slug: "sample-project",
      summary: "A sample project entry to demonstrate the layout.",
      body: "Replace this with a real project case study from the dashboard.",
      published: true,
      order: 0,
    },
  });

  console.log("Seed complete.");
  console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
