export function Tile({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="tile">
      <span className="lbl">{label}</span>
      <span className="v">{value}</span>
      {detail ? <span className="d">{detail}</span> : null}
    </div>
  );
}
