import WeeklyJobs from "../components/WeeklyJobs";
import DesignDesk from "../components/DesignDesk";

export default function WeeklyJobsPage({ onOpenLightbox }) {
  return (
    <>
      <WeeklyJobs />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
    </>
  );
}
