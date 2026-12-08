import WeeklyJobs from "../components/WeeklyJobs";
import DesignDesk from "../components/DesignDesk";

export default function WeeklyJobsPage({ reduced, onOpenLightbox }) {
  return (
    <>
      <WeeklyJobs reduced={reduced} />
      <DesignDesk onOpenLightbox={onOpenLightbox} />
    </>
  );
}
