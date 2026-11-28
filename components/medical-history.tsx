export function MedicalHistory() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-medium">Chronic Conditions</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Hypertension (Diagnosed 2018)</li>
          <li>Type 2 Diabetes (Diagnosed 2019)</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Past Surgeries</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Appendectomy (2010)</li>
          <li>Knee Arthroscopy (2015)</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Hospitalizations</h3>
        <div className="rounded-md border">
          <div className="grid grid-cols-3 p-3 text-sm font-medium border-b">
            <div>Date</div>
            <div>Reason</div>
            <div>Hospital</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm">
            <div>Mar 15, 2022</div>
            <div>Diabetic Ketoacidosis</div>
            <div>AIIMS Delhi</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm bg-muted/50">
            <div>Nov 10, 2020</div>
            <div>COVID-19 Pneumonia</div>
            <div>Fortis Hospital</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm">
            <div>Jun 5, 2015</div>
            <div>Knee Surgery</div>
            <div>Apollo Hospital</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Family History</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Father: Hypertension, Coronary Artery Disease</li>
          <li>Mother: Type 2 Diabetes</li>
          <li>Brother: No significant medical conditions</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Immunizations</h3>
        <div className="rounded-md border">
          <div className="grid grid-cols-3 p-3 text-sm font-medium border-b">
            <div>Vaccine</div>
            <div>Date</div>
            <div>Due Date</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm">
            <div>COVID-19 Booster</div>
            <div>Jan 15, 2023</div>
            <div>Jan 2024</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm bg-muted/50">
            <div>Influenza</div>
            <div>Oct 10, 2022</div>
            <div>Oct 2023</div>
          </div>
          <div className="grid grid-cols-3 p-3 text-sm">
            <div>Tetanus</div>
            <div>Mar 22, 2019</div>
            <div>Mar 2029</div>
          </div>
        </div>
      </div>
    </div>
  )
}
