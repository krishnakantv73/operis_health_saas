import { useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <div className="text-sm text-slate-500 mb-4">
      {segments.map((seg, index) => (
        <span key={index}>
          {seg}
          {index < segments.length - 1 && " / "}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumb;