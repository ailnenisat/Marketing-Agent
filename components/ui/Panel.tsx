import type { ReactNode } from "react";

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`.trim()}>{children}</section>;
}

export function PanelHeader({
  title,
  note,
  right,
}: {
  title: string;
  note?: string;
  right?: ReactNode;
}) {
  return (
    <div className="panel-h">
      <h2>{title}</h2>
      {note ? <span className="muted">{note}</span> : null}
      {right ? <div className="right">{right}</div> : null}
    </div>
  );
}

export function PanelBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`panel-b ${className}`.trim()}>{children}</div>;
}
