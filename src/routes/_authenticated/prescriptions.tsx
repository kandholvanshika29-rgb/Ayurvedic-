import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye, Plus } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/prescriptions")({
  head: () => ({
    meta: [
      { title: "Dashboard | NirogiTanman" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Page,
});

type Medicine = { name: string; dosage: string; duration: string };
type Prescription = {
  id: string; doctor_name: string; specialization: string | null;
  prescription_date: string; diagnosis: string | null;
  medicines: Medicine[]; notes: string | null; pdf_url: string | null;
};

function Page() {
  const [rows, setRows] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data, error } = await supabase.from("prescriptions").select("*").order("prescription_date", { ascending: false });
    if (error) toast.error(error.message);
    setRows((data as unknown as Prescription[]) ?? []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const addSample = async () => {
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("prescriptions").insert({
      user_id: u.user!.id,
      doctor_name: "Dr. Ananya Sharma",
      specialization: "Ayurvedic Physician",
      prescription_date: new Date().toISOString().slice(0, 10),
      diagnosis: "Vata imbalance, mild insomnia",
      medicines: [
        { name: "Ashwagandha Churna", dosage: "1 tsp twice daily", duration: "30 days" },
        { name: "Brahmi Ghrita", dosage: "5 ml at bedtime", duration: "15 days" },
      ],
      notes: "Avoid caffeine after 2pm. Practice Nadi Shodhana pranayama.",
    });
    if (error) toast.error(error.message); else { toast.success("Sample prescription added"); load(); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display">Prescriptions</h1>
          <p className="text-muted-foreground">All prescriptions issued by your Ayurvedic doctors.</p>
        </div>
        <Button onClick={addSample}><Plus className="h-4 w-4 mr-2" />Add Sample</Button>
      </div>

      {loading ? <p className="text-muted-foreground">Loading…</p> :
        rows.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-10 text-center">
            <FileText className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No prescriptions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rows.map((p) => (
              <div key={p.id} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex justify-between flex-wrap gap-3">
                  <div>
                    <div className="font-display text-lg">{p.doctor_name}</div>
                    <div className="text-sm text-muted-foreground">{p.specialization} · {new Date(p.prescription_date).toLocaleDateString()}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => toast.info("Preview coming soon")}><Eye className="h-4 w-4 mr-1" />View</Button>
                    <Button size="sm" onClick={() => p.pdf_url ? window.open(p.pdf_url) : toast.info("PDF not attached")}><Download className="h-4 w-4 mr-1" />PDF</Button>
                  </div>
                </div>
                {p.diagnosis && <div className="mt-4 text-sm"><span className="font-medium">Diagnosis:</span> {p.diagnosis}</div>}
                <div className="mt-4">
                  <div className="text-sm font-medium mb-2">Medicines</div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="text-left text-muted-foreground">
                        <tr><th className="py-1 pr-4">Name</th><th className="py-1 pr-4">Dosage</th><th className="py-1">Duration</th></tr>
                      </thead>
                      <tbody>
                        {p.medicines.map((m, i) => (
                          <tr key={i} className="border-t border-border"><td className="py-2 pr-4">{m.name}</td><td className="py-2 pr-4">{m.dosage}</td><td className="py-2">{m.duration}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {p.notes && <div className="mt-4 text-sm text-muted-foreground italic">Note: {p.notes}</div>}
              </div>
            ))}
          </div>
        )}
    </div>
  );
}
