import { useSearchParams } from "react-router-dom";

export default function UseUrlPosition() {
  const [searchParams] = useSearchParams();
  const lat = Number(searchParams.get("lat") || 33.8938);
  const lng = Number(searchParams.get("lng")) || 35.5018;

  return [lat, lng];
}
