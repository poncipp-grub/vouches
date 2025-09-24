import ControlDashboard from "@/components/ControlDashboard";

export default function ControlDashboardStoryboard() {
  return (
    <div className="bg-black">
      <ControlDashboard userTier="professional" tokenBalance={120} />
    </div>
  );
}
