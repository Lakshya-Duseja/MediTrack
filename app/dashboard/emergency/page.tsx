import { EmergencyAccess } from "@/components/emergency-access"

export default function EmergencyPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Emergency Access</h1>
        <p className="text-muted-foreground">Quick access to patient records in emergency situations</p>
      </div>
      <EmergencyAccess />
    </div>
  )
}
