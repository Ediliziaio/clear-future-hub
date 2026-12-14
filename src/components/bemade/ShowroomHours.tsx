import { showrooms, type ShowroomId } from "@/lib/showrooms";

const ShowroomHours = ({ showroom }: { showroom?: ShowroomId }) => (
  <span className="block" data-showroom-hours={showroom ?? "both"}>
    {(showroom ? [showroom] : ["meda", "arcore"] as const).map((id) => (
      <span className="block" key={id}>
        {!showroom && <strong>{showrooms[id].name}: </strong>}
        {showrooms[id].hours.join(" · ")}
      </span>
    ))}
  </span>
);

export default ShowroomHours;
