const { PrismaClient } = require("@prisma/client");
const { randomUUID } = require("crypto");

const db = new PrismaClient();

const doctors = [
  {
    name: "Dr. Arjun Mehta",
    email: "arjun.mehta@hospital.com",
    specialty: "Cardiologist",
    experience: 15,
    description: "Senior cardiologist with 15+ years of experience in interventional cardiology, heart failure management, and preventive cardiac care. Trained at AIIMS Delhi.",
  },
  {
    name: "Dr. Priya Sharma",
    email: "priya.sharma@hospital.com",
    specialty: "Dermatologist",
    experience: 10,
    description: "Board-certified dermatologist specializing in acne treatment, skin allergies, cosmetic dermatology, and laser treatments. Known for patient-friendly approach.",
  },
  {
    name: "Dr. Rajeev Kapoor",
    email: "rajeev.kapoor@hospital.com",
    specialty: "Orthopedic Surgeon",
    experience: 20,
    description: "Expert orthopedic surgeon with over 20 years in joint replacement, sports injuries, and spinal surgeries. Former HOD at Max Hospital.",
  },
  {
    name: "Dr. Sneha Iyer",
    email: "sneha.iyer@hospital.com",
    specialty: "Pediatrician",
    experience: 12,
    description: "Compassionate pediatrician specializing in newborn care, childhood vaccinations, and developmental disorders. Loved by kids and parents alike.",
  },
  {
    name: "Dr. Vikram Singh",
    email: "vikram.singh@hospital.com",
    specialty: "Neurologist",
    experience: 18,
    description: "Leading neurologist with expertise in stroke management, epilepsy, migraines, and neurodegenerative diseases. Published 40+ research papers.",
  },
  {
    name: "Dr. Ananya Reddy",
    email: "ananya.reddy@hospital.com",
    specialty: "Gynecologist",
    experience: 14,
    description: "Experienced gynecologist and obstetrician specializing in high-risk pregnancies, PCOS management, fertility treatments, and minimally invasive surgeries.",
  },
  {
    name: "Dr. Rohit Gupta",
    email: "rohit.gupta@hospital.com",
    specialty: "General Physician",
    experience: 8,
    description: "Dedicated general physician skilled in diagnosing and treating common illnesses, diabetes management, hypertension, and preventive health checkups.",
  },
  {
    name: "Dr. Kavitha Nair",
    email: "kavitha.nair@hospital.com",
    specialty: "Ophthalmologist",
    experience: 16,
    description: "Expert eye surgeon specializing in cataract surgery, LASIK, glaucoma treatment, and retinal disorders. Over 5000 successful surgeries performed.",
  },
  {
    name: "Dr. Amit Patel",
    email: "amit.patel@hospital.com",
    specialty: "Psychiatrist",
    experience: 11,
    description: "Empathetic psychiatrist specializing in anxiety, depression, OCD, bipolar disorder, and stress management. Provides both therapy and medication support.",
  },
  {
    name: "Dr. Meera Joshi",
    email: "meera.joshi@hospital.com",
    specialty: "ENT Specialist",
    experience: 9,
    description: "Skilled ENT surgeon treating sinusitis, hearing loss, tonsillitis, and sleep apnea. Expert in endoscopic sinus surgeries and voice disorders.",
  },
  {
    name: "Dr. Sanjay Verma",
    email: "sanjay.verma@hospital.com",
    specialty: "Pulmonologist",
    experience: 13,
    description: "Pulmonary medicine specialist with expertise in asthma, COPD, tuberculosis, lung infections, and sleep disorders. ICU and ventilator management expert.",
  },
  {
    name: "Dr. Ritu Agarwal",
    email: "ritu.agarwal@hospital.com",
    specialty: "Endocrinologist",
    experience: 10,
    description: "Specialist in hormonal disorders including diabetes, thyroid diseases, PCOS, osteoporosis, and adrenal disorders. Holistic treatment approach.",
  },
  {
    name: "Dr. Karan Malhotra",
    email: "karan.malhotra@hospital.com",
    specialty: "Urologist",
    experience: 17,
    description: "Renowned urologist specializing in kidney stones, prostate treatment, urinary infections, and robotic-assisted surgeries. Trained in Germany.",
  },
  {
    name: "Dr. Nisha Bansal",
    email: "nisha.bansal@hospital.com",
    specialty: "Dentist",
    experience: 7,
    description: "Modern dentist offering root canals, teeth whitening, braces, dental implants, and smile makeovers. Gentle and pain-free treatments guaranteed.",
  },
  {
    name: "Dr. Deepak Rao",
    email: "deepak.rao@hospital.com",
    specialty: "Gastroenterologist",
    experience: 14,
    description: "Gastro specialist treating acidity, IBS, liver diseases, ulcers, and performing advanced endoscopic procedures. Diet and lifestyle counseling included.",
  },
  {
    name: "Dr. Swati Kulkarni",
    email: "swati.kulkarni@hospital.com",
    specialty: "Oncologist",
    experience: 19,
    description: "Senior oncologist specializing in breast cancer, lung cancer, chemotherapy, immunotherapy, and palliative care. Compassionate cancer care advocate.",
  },
  {
    name: "Dr. Manish Tiwari",
    email: "manish.tiwari@hospital.com",
    specialty: "Nephrologist",
    experience: 12,
    description: "Kidney specialist managing chronic kidney disease, dialysis, kidney transplant evaluation, and electrolyte disorders. Research-driven practice.",
  },
  {
    name: "Dr. Pooja Deshmukh",
    email: "pooja.deshmukh@hospital.com",
    specialty: "Rheumatologist",
    experience: 9,
    description: "Expert in autoimmune diseases including rheumatoid arthritis, lupus, gout, and ankylosing spondylitis. Personalized treatment plans for every patient.",
  },
  {
    name: "Dr. Aakash Bhatt",
    email: "aakash.bhatt@hospital.com",
    specialty: "General Surgeon",
    experience: 16,
    description: "Skilled general surgeon performing hernia repairs, appendectomies, gallbladder removals, and laparoscopic procedures. Fast recovery focus.",
  },
  {
    name: "Dr. Divya Saxena",
    email: "divya.saxena@hospital.com",
    specialty: "Physiotherapist",
    experience: 6,
    description: "Certified physiotherapist specializing in sports rehabilitation, post-surgery recovery, back pain management, and ergonomic assessments.",
  },
];

async function seedDoctors() {
  console.log("🏥 Seeding 20 doctors...\n");

  let created = 0;
  for (const doc of doctors) {
    // Skip if email already exists
    const existing = await db.user.findUnique({ where: { email: doc.email } });
    if (existing) {
      console.log(`⏭️  Skipped (already exists): ${doc.name}`);
      continue;
    }

    await db.user.create({
      data: {
        clerkUserId: `seed_doctor_${randomUUID()}`,
        email: doc.email,
        name: doc.name,
        specialty: doc.specialty,
        experience: doc.experience,
        description: doc.description,
        credentialUrl: "https://credentials.example.com/verified",
        role: "DOCTOR",
        verificationStatus: "VERIFIED",
        credits: 0,
      },
    });

    created++;
    console.log(`✅ Created: ${doc.name} — ${doc.specialty} (${doc.experience} yrs)`);
  }

  console.log(`\n🎉 Done! ${created} doctors added.`);
}

seedDoctors()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
