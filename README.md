# 🩺 MediMeet – Doctor Appointment Platform

**MediMeet** is a full-stack healthcare appointment platform designed to simplify the process of finding doctors and booking medical appointments. It provides a seamless experience for patients, doctors, and administrators through role-based dashboards and appointment management.

## 🚀 Features

- **User Authentication:** Secure sign-up and sign-in using Clerk.
- **Patient Dashboard:** Browse doctors, book appointments, and manage bookings.
- **Doctor Dashboard:** Manage appointments, availability, and earnings.
- **Admin Dashboard:** Verify doctors and manage platform activities.
- **Doctor Discovery:** Find doctors based on medical specialties.
- **Appointment Booking:** Schedule appointments using available time slots.
- **Credit Management:** Purchase credit packages and track transactions.
- **Demo Checkout:** Simulated credit purchase functionality.
- **Video Call Interface:** Dedicated interface for online consultations.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React.js | User interface |
| JavaScript | Application logic |
| Tailwind CSS | Styling |
| Prisma ORM | Database management |
| PostgreSQL | Database |
| Clerk | Authentication |
| Shadcn/UI | UI components |

## 📁 Project Structure

```text
medimeet-doctor-appointment/
│
├── actions/          # Server actions
├── app/              # Next.js app routes and pages
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── lib/              # Utilities and database configuration
├── prisma/           # Database schema and migrations
├── public/           # Static assets
├── scripts/          # Database seed scripts
│
├── package.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Kartikye12/medimeet-doctor-appointment.git
```

### 2. Navigate to the Project

```bash
cd medimeet-doctor-appointment
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure the required credentials:

```env
DATABASE_URL="your_postgresql_connection_string"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
```

Add any other environment variables required by your project configuration.

**Important:** Never commit your `.env` file or expose API keys and credentials publicly.

### 5. Set Up the Database

```bash
npx prisma generate
npx prisma db push
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 User Roles

- **Patient:** Discover doctors and book appointments.
- **Doctor:** Manage appointments and availability.
- **Admin:** Verify doctors and manage platform operations.

## 🔮 Future Enhancements

- Real-time video consultations using WebRTC or a video communication service.
- Real-time appointment notifications.
- Enhanced patient-doctor communication.
- Improved healthcare analytics and reporting.

## 👨‍💻 Developer

**Kartikye Swarup**

Computer Science Engineering (Artificial Intelligence)

GitHub: [@Kartikye12](https://github.com/Kartikye12)

---

⭐ If you find this project interesting, consider giving it a star!
