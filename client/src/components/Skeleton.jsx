export default function Skeleton({ width = '100%', height = 14, radius }) {
  return <span className="skeleton" style={{ width, height, borderRadius: radius }} />;
}
