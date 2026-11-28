export function PatientMedications() {
  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <div className="grid grid-cols-5 p-3 text-sm font-medium border-b">
          <div className="col-span-2">Medication</div>
          <div>Dosage</div>
          <div>Frequency</div>
          <div>Prescribed</div>
        </div>
        <div className="grid grid-cols-5 p-3 text-sm">
          <div className="col-span-2">Metformin</div>
          <div>500mg</div>
          <div>Twice daily</div>
          <div>Jan 15, 2023</div>
        </div>
        <div className="grid grid-cols-5 p-3 text-sm bg-muted/50">
          <div className="col-span-2">Lisinopril</div>
          <div>10mg</div>
          <div>Once daily</div>
          <div>Jan 15, 2023</div>
        </div>
        <div className="grid grid-cols-5 p-3 text-sm">
          <div className="col-span-2">Atorvastatin</div>
          <div>20mg</div>
          <div>Once daily at night</div>
          <div>Jan 15, 2023</div>
        </div>
        <div className="grid grid-cols-5 p-3 text-sm bg-muted/50">
          <div className="col-span-2">Aspirin</div>
          <div>81mg</div>
          <div>Once daily</div>
          <div>Jan 15, 2023</div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Medication Notes</h3>
        <div className="rounded-md border p-3 text-sm">
          <p>Patient reports occasional stomach discomfort with Metformin. Advised to take with food.</p>
          <p className="mt-2">
            Lisinopril dose was reduced from 20mg to 10mg on March 10, 2023 due to low blood pressure readings.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Prescription History</h3>
        <div className="rounded-md border">
          <div className="grid grid-cols-4 p-3 text-sm font-medium border-b">
            <div>Date</div>
            <div>Medication</div>
            <div>Prescribed By</div>
            <div>Status</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm">
            <div>Jan 15, 2023</div>
            <div>Multiple (current)</div>
            <div>Dr. Sharma</div>
            <div>Active</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm bg-muted/50">
            <div>Oct 10, 2022</div>
            <div>Metformin, Lisinopril</div>
            <div>Dr. Gupta</div>
            <div>Expired</div>
          </div>
          <div className="grid grid-cols-4 p-3 text-sm">
            <div>Jul 5, 2022</div>
            <div>Metformin, Lisinopril</div>
            <div>Dr. Sharma</div>
            <div>Expired</div>
          </div>
        </div>
      </div>
    </div>
  )
}
