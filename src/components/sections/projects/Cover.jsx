import { COVERS } from "@/data/projectCovers";
import "./cover.css";

const Cover = ({ id }) => (
  <img className="cover" src={COVERS[id]} width="1280" height="720"
    alt="" draggable={false} loading="lazy" decoding="async" />
);

export default Cover;
