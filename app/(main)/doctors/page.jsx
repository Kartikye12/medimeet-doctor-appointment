import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { UserIcon } from "lucide-react";
import { getAllVerifiedDoctors } from "@/actions/doctors-listing";

export default async function DoctorsPage() {
  const { doctors, error } = await getAllVerifiedDoctors();

  return (
    <>
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Find Your Doctor</h1>
        <p className="text-muted-foreground text-lg">
          Browse verified doctors
        </p>
      </div>

      {error && (
        <p className="text-red-400 text-center">{error}</p>
      )}

      {doctors && doctors.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {doctors.map((doctor) => (
            <Link
              key={doctor.id}
              href={`/doctors/${encodeURIComponent(doctor.specialty ?? "")}/${doctor.id}`}
            >
              <Card className="hover:border-emerald-700/40 transition-all cursor-pointer border-emerald-900/20 h-full">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-emerald-900/20 flex items-center justify-center mb-4">
                    <UserIcon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h3 className="font-medium text-white">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center mt-8">
          No verified doctors found. Check the admin panel for pending approvals.
        </p>
      )}
    </>
  );
}
