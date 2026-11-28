export function PatientVitals() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-md border p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Blood Pressure</h3>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">130/85</span>
            <span className="text-sm text-muted-foreground mb-1">mmHg</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Last measured: Today, 10:30 AM</p>
        </div>

        <div className="rounded-md border p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Heart Rate</h3>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">78</span>
            <span className="text-sm text-muted-foreground mb-1">bpm</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Last measured: Today, 10:30 AM</p>
        </div>

        <div className="rounded-md border p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Blood Glucose</h3>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">142</span>
            <span className="text-sm text-muted-foreground mb-1">mg/dL</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Last measured: Today, 8:00 AM (fasting)</p>
        </div>

        <div className="rounded-md border p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Body Temperature</h3>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">98.6</span>
            <span className="text-sm text-muted-foreground mb-1">°F</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Last measured: Today, 10:30 AM</p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Vital Signs History</h3>
        <div className="rounded-md border">
          <div className="grid grid-cols-6 p-3 text-sm font-medium border-b">
            <div>Date</div>
            <div>Blood Pressure</div>
            <div>Heart Rate</div>
            <div>Resp. Rate</div>
            <div>Temperature</div>
            <div>SpO2</div>
          </div>
          <div className="grid grid-cols-6 p-3 text-sm">
            <div>Today</div>
            <div>130/85</div>
            <div>78</div>
            <div>16</div>
            <div>98.6°F</div>
            <div>98%</div>
          </div>
          <div className="grid grid-cols-6 p-3 text-sm bg-muted/50">
            <div>Mar 15, 2023</div>
            <div>135/88</div>
            <div>82</div>
            <div>18</div>
            <div>98.4°F</div>
            <div>97%</div>
          </div>
          <div className="grid grid-cols-6 p-3 text-sm">
            <div>Jan 10, 2023</div>
            <div>140/90</div>
            <div>76</div>
            <div>16</div>
            <div>98.8°F</div>
            <div>98%</div>
          </div>
          <div className="grid grid-cols-6 p-3 text-sm bg-muted/50">
            <div>Oct 22, 2022</div>
            <div>138/88</div>
            <div>74</div>
            <div>14</div>
            <div>98.6°F</div>
            <div>99%</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Notes</h3>
        <div className="rounded-md border p-3 text-sm">
          <p>Blood pressure has been trending downward since medication adjustment in January 2023.</p>
          <p className="mt-2">
            Patient reports checking blood glucose at home 2-3 times per day with readings typically between 120-160
            mg/dL.
          </p>
        </div>
      </div>
    </div>
  )
}
