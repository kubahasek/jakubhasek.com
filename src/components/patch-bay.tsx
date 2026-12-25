import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useLocale } from "@/components/locale-provider";

type Point = [number, number];
type Cable = [source: string, app: string];

const apps = ["Discord", "OBS", "Zoom"];

function cablePath(a: Point, b: Point) {
  const distance = Math.abs(b[0] - a[0]);
  const reach = Math.max(30, distance / 2);
  const sag = Math.min(26, distance * 0.12);
  return `M${a} C${a[0] + reach},${a[1] + sag} ${b[0] - reach},${b[1] + sag} ${b}`;
}

/** A working copy of the app's patch bay: join a source to an app, or pull the cable. */
export function PatchBay() {
  const { t } = useLocale();
  const sources = [
    { id: "mic", name: t("Mic", "Mikrofon"), object: t("the mic", "mikrofon") },
    { id: "guitar", name: t("Guitar", "Kytara"), object: t("the guitar", "kytaru") },
    { id: "music", name: t("Music", "Hudba"), object: t("music", "hudbu") },
  ];
  const [cables, setCables] = useState<Cable[]>([["mic", "Discord"], ["music", "Discord"], ["guitar", "OBS"]]);
  const [picked, setPicked] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ jack: string; start: Point; to?: Point } | null>(null);
  const [points, setPoints] = useState<Record<string, Point>>({});
  const bay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bay.current!;
    const measure = () => {
      const box = element.getBoundingClientRect();
      const next: Record<string, Point> = {};
      for (const jack of element.querySelectorAll<HTMLElement>("[data-jack]")) {
        const r = jack.getBoundingClientRect();
        next[jack.dataset.jack!] = [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
      }
      setPoints(next);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  const isSource = (jack: string) => sources.some((s) => s.id === jack);
  /** Joins two sockets, or pulls the cable they already share. */
  const join = (a: string, b: string) => {
    if (isSource(a) === isSource(b)) return false;
    const [source, app] = isSource(a) ? [a, b] : [b, a];
    setCables((current) => {
      const rest = current.filter(([s, d]) => s !== source || d !== app);
      return rest.length < current.length ? rest : [...current, [source, app]];
    });
    return true;
  };
  const pick = (jack: string) => {
    if (picked && join(picked, jack)) setPicked(null);
    else setPicked(picked === jack ? null : jack);
  };
  // Cable ends cover the sockets, so find the socket by distance.
  const local = (e: PointerEvent): Point => {
    const box = bay.current!.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const jackAt = ([x, y]: Point) => Object.keys(points).find((id) => Math.hypot(x - points[id][0], y - points[id][1]) < 26);

  const jack = (id: string, label: string) => {
    const held = drag?.jack ?? picked;
    return (
      <button type="button" className="jack" data-jack={id} aria-label={label} aria-pressed={picked === id}
        data-open={held !== null && isSource(held) !== isSource(id) ? "" : undefined}
        // Pointer presses are handled on the bay; this is the keyboard path.
        onClick={(e) => e.detail === 0 && pick(id)} />
    );
  };
  const hears = (app: string) => {
    const names = sources.filter((s) => cables.some(([source, d]) => source === s.id && d === app)).map((s) => s.object);
    if (!names.length) return t("hears nothing", "neslyší nic");
    const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${t("and", "a")} ${names.at(-1)}` : names[0];
    return t("hears ", "slyší ") + list;
  };
  const wire = (a: Point, b: Point, color: string) => {
    const d = cablePath(a, b);
    return (
      <>
        <path className="cable" d={d} />
        <path className="cable-core" d={d} data-color={color} />
        <circle cx={a[0]} cy={a[1]} data-color={color} />
        <circle cx={b[0]} cy={b[1]} data-color={color} />
      </>
    );
  };

  return (
    <div className="patch" ref={bay} role="group"
      aria-label={t("Patch bay. Pick a socket, then another one, to plug or pull a cable.", "Propojovací panel. Vyberte jednu zdířku a pak druhou, tím kabel zapojíte nebo vytáhnete.")}
      onPointerDown={(e) => {
        const at = local(e);
        const id = jackAt(at);
        if (!id) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDrag({ jack: id, start: at });
      }}
      onPointerMove={(e) => {
        if (!drag) return;
        const at = local(e);
        if (drag.to || Math.hypot(at[0] - drag.start[0], at[1] - drag.start[1]) >= 5) setDrag({ ...drag, to: at });
      }}
      onPointerUp={(e) => {
        if (!drag) return;
        setDrag(null);
        if (!drag.to) return pick(drag.jack);
        setPicked(null);
        const target = jackAt(local(e));
        if (target) join(drag.jack, target);
      }}
      onPointerCancel={() => setDrag(null)}
    >
      <svg aria-hidden="true">
        {cables.map(([source, app]) => points[source] && points[app] && (
          <g key={`${source}-${app}`}>
            {wire(points[source], points[app], source)}
            <path className="cable-hit" d={cablePath(points[source], points[app])} onClick={() => join(source, app)} />
          </g>
        ))}
        {drag?.to && points[drag.jack] && wire(points[drag.jack], drag.to, isSource(drag.jack) ? drag.jack : "mic")}
      </svg>
      <div className="patch-side">
        {sources.map((s) => (
          <div className="patch-box" data-color={s.id} key={s.id}>
            <p>{s.name}</p>
            {jack(s.id, t(`${s.name} cable`, `Kabel pro ${s.object}`))}
          </div>
        ))}
      </div>
      <div className="patch-side">
        {apps.map((app) => (
          <div className="patch-box" key={app}>
            {jack(app, t(`${app} microphone`, `Mikrofon pro ${app}`))}
            <p>{app}<span aria-live="polite">{hears(app)}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}
