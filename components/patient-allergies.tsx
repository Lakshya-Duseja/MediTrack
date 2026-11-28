import { AlertCircle } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

export function PatientAllergies() {
  return (
    <div className="space-y-4">
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Severe Allergies</AlertTitle>
        <AlertDescription>
          This patient has severe allergic reactions to Penicillin that may be life-threatening.
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Known Allergies</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="destructive" className="text-sm">
            Penicillin
          </Badge>
          <Badge variant="destructive" className="text-sm">
            Shellfish
          </Badge>
          <Badge variant="outline" className="text-sm">
            Pollen
          </Badge>
          <Badge variant="outline" className="text-sm">
            Dust Mites
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Allergy Details</h3>
        <div className="rounded-md border">
          <div className="grid grid-cols-4 p-3 text-sm font-medium border-b">
            <div>Allergen</div>
            <div>Reaction</div>
            <div>Severity</div>
            <div>First Observed</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm">
            <div>Penicillin</div>
            <div>Anaphylaxis</div>
            <div>Severe</div>
            <div>2010</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm bg-muted/50">
            <div>Shellfish</div>
            <div>Hives, Swelling</div>
            <div>Moderate</div>
            <div>2015</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm">
            <div>Pollen</div>
            <div>Sneezing, Congestion</div>
            <div>Mild</div>
            <div>Unknown</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm bg-muted/50">
            <div>Dust Mites</div>
            <div>Itchy eyes, Sneezing</div>
            <div>Mild</div>
            <div>Unknown</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Management Plan</h3>
        <div className="rounded-md border p-3 text-sm">
          <p>Patient carries an epinephrine auto-injector for emergency use in case of anaphylactic reaction.</p>
          <p className="mt-2">Seasonal allergies managed with over-the-counter antihistamines as needed.</p>
        </div>
      </div>
    </div>
  )
}
