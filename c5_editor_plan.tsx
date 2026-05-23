import { useState } from "react";

const GOLD = "#C9A84C";
const DARK = "#1A1A1A";
const CARD = "#2C2C2C";
const MUTED = "#888";
const WHITE = "#fff";

const days = ["L", "M", "X", "J", "V"];
const blocks = ["Calentamiento", "Fortalecimiento", "Musculación", "WOD"];

const initialPlan = {
  L: {
    Calentamiento: "10 min emom bike · solo nasal",
    Fortalecimiento: "3 rds · Mountain Climber · Seated leg lifts · Monster walk",
    Musculación: "Deadlift 5×5 building up · Curl femoral 5×15",
    WOD: "21-15-9 · Hang pw clean 75lb · Wall ball · T2b",
  },
  M: {
    Calentamiento: "1 min row no strap · Shoulder mobility PVC",
    Fortalecimiento: "5 rds · Snow ángel · Seated L sit press · Plate HS step up",
    Musculación: "Trabajo de agarre 3 rds · Hanging · Scapular pull ups",
    WOD: "3 rds · 12 cal row · 12 HSPU · 12 dual db hang snatch",
  },
  X: {
    Calentamiento: "5 min bike moderado · 3 rds lateral bunny hops",
    Fortalecimiento: "5 rds · Lateral plank · Frog position · Rotación cadera",
    Musculación: "Bulgarian split squat 5×15 · Extensión cuádriceps 5×12",
    WOD: "30 cal assault bike · 30 pw snatch · 200 DU · 20 OHS",
  },
  J: {
    Calentamiento: "3 rds · PVC around the world · Dead hang bar",
    Fortalecimiento: "5 rds · Btn W strict press · L-sit get up · Strict leg raises",
    Musculación: "6 rds · Chin ups · Bar MU · Farmer hold 30s",
    WOD: "Trabajo de fuerza · 90mt farmer carry · 60mt front rack",
  },
  V: {
    Calentamiento: "5 rds · Row damper 1/5/10 · 8-10 cal",
    Fortalecimiento: "5 rds · Plank jack · Lateral knee cossack · Goblet sq",
    Musculación: "Capacidad aeróbica · 2 rds · 50 cal bike · 50 cal row",
    WOD: "Emom 20 min · Bench press · Front squat · Deadlift",
  },
};

const blockColors = {
  Calentamiento: "#185FA5",
  Fortalecimiento: "#3B6D11",
  Musculación: "#854F0B",
  WOD: "#A32D2D",
};

const steps = [
  {
    id: "frame",
    title: "1 · Configurar el Frame",
    content: [
      { label: "Tamaño", value: "390 × 844 px · iPhone 14" },
      { label: "Fill", value: "#1A1A1A" },
      { label: "Auto layout", value: "Vertical · gap 0px" },
      { label: "Clip content", value: "ON" },
    ],
    tip: "Activa Clip content para que el scroll del contenido no desborde el frame del celular.",
  },
  {
    id: "header",
    title: "2 · Header fijo",
    content: [
      { label: "Altura", value: "52px · fill #111111" },
      { label: "Título", value: "Barlow Cond. Bold · 14px · #C9A84C" },
      { label: "Badge semana", value: "Rect · rx 8 · fill #2a1f00" },
      { label: "Fix position", value: "ON — no se mueve al scrollear" },
    ],
    tip: "El header y la nav bar deben tener 'Fix position when scrolling' activado en Constraints.",
  },
  {
    id: "selector",
    title: "3 · Selector de atletas",
    content: [
      { label: "Componente", value: "Avatar row · Auto layout H" },
      { label: "Avatar activo", value: "Border 2px #C9A84C" },
      { label: "Avatar inactivo", value: "Opacity 50% · sin borde" },
      { label: "Interacción", value: "On Click → Change to atleta seleccionado" },
    ],
    tip: "Crea un componente Avatar con variantes: active / inactive. El Smart Animate entre variantes dará la transición de selección.",
  },
  {
    id: "tabs",
    title: "4 · Tabs de días (L–V)",
    content: [
      { label: "Ancho tab", value: "Flex 1 · altura 28px" },
      { label: "Tab activo", value: "Fill #C9A84C · texto #1A1A1A · Bold" },
      { label: "Tab inactivo", value: "Fill #222 · texto #888" },
      { label: "Animación", value: "Smart Animate · 200ms · Ease out" },
    ],
    tip: "Cada día es un frame separado. Los tabs deben tener el mismo nombre de capa en todos los frames para que Smart Animate funcione.",
  },
  {
    id: "bloques",
    title: "5 · Cards de bloques",
    content: [
      { label: "Fill", value: "#2C2C2C · rx 8" },
      { label: "Border left", value: "2px · color por bloque" },
      { label: "Título bloque", value: "Barlow Cond. Bold · 11px · color bloque" },
      { label: "Campo editable", value: "Textarea mock · fill #222 · borde #444" },
    ],
    tip: "El borde izquierdo de color identifica visualmente el tipo de bloque. Calentamiento = azul, Fortalecimiento = verde, Musculación = dorado, WOD = rojo.",
  },
  {
    id: "prototype",
    title: "6 · Prototipo e interacciones",
    content: [
      { label: "Tabs días", value: "On Click → Navigate to · Smart Animate 200ms" },
      { label: "Campo editable", value: "On Click → Change to estado Active · border gold" },
      { label: "Btn Guardar", value: "On Click → Overlay confirmación · Dissolve 150ms" },
      { label: "Btn Editar bloque", value: "On Click → Open overlay modal edición" },
    ],
    tip: "El overlay de confirmación al guardar refuerza que la acción fue exitosa. Diseña un frame pequeño (280×120px) con 'Plan guardado ✓' y conéctalo como overlay centrado.",
  },
];

export default function App() {
  const [activeDay, setActiveDay] = useState("L");
  const [activeBlock, setActiveBlock] = useState(null);
  const [editingBlock, setEditingBlock] = useState(null);
  const [plan, setPlan] = useState(initialPlan);
  const [editText, setEditText] = useState("");
  const [saved, setSaved] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState("simulator");

  const handleEdit = (block) => {
    setEditingBlock(block);
    setEditText(plan[activeDay][block]);
  };

  const handleSave = () => {
    if (editingBlock) {
      setPlan(p => ({ ...p, [activeDay]: { ...p[activeDay], [editingBlock]: editText } }));
      setEditingBlock(null);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabStyle = (t) => ({
    flex: 1, padding: "6px 0", borderRadius: 6, fontSize: 12,
    cursor: "pointer", textAlign: "center", border: "none",
    background: activeTab === t ? GOLD : "transparent",
    color: activeTab === t ? DARK : MUTED,
    fontWeight: activeTab === t ? 500 : 400,
  });

  return (
    <div style={{ fontFamily: "var(--font-sans)", padding: "1rem 0" }}>

      {/* Main tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "var(--color-background-secondary)", borderRadius: 10, padding: 4 }}>
        {[["simulator", "Simulador interactivo"], ["layers", "Estructura de capas"], ["steps", "Paso a paso Figma"]].map(([id, label]) => (
          <button key={id} onClick={() => setActiveTab(id)} style={tabStyle(id)}>{label}</button>
        ))}
      </div>

      {/* SIMULATOR */}
      {activeTab === "simulator" && (
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
          {/* Phone */}
          <div style={{ background: "var(--color-background-secondary)", borderRadius: 16, padding: 16, flexShrink: 0 }}>
            <div style={{ width: 200, background: DARK, borderRadius: 28, border: `2px solid #2C2C2C`, overflow: "hidden", display: "flex", flexDirection: "column", minHeight: 420 }}>
              {/* notch */}
              <div style={{ height: 5, width: 44, background: "#2C2C2C", borderRadius: 3, margin: "8px auto 0" }} />
              {/* header */}
              <div style={{ padding: "6px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "0.5px solid #2C2C2C", background: "#111" }}>
                <span style={{ fontSize: 11, fontWeight: 500, color: GOLD, letterSpacing: "0.04em" }}>Editor de plan</span>
                <span style={{ fontSize: 9, background: "#2a1f00", color: GOLD, borderRadius: 8, padding: "1px 6px" }}>Sem 3 · Mes 10</span>
              </div>
              {/* body */}
              <div style={{ flex: 1, padding: "8px 10px", display: "flex", flexDirection: "column", gap: 7, overflowY: "auto" }}>
                {/* avatars */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {[["PG", GOLD], ["JM", "#888"]].map(([init, bg]) => (
                    <div key={init} style={{ width: 26, height: 26, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 500, color: DARK, border: init === "PG" ? `2px solid ${GOLD}` : "2px solid transparent" }}>{init}</div>
                  ))}
                  <span style={{ fontSize: 9, color: GOLD, marginLeft: "auto" }}>Paola · Julian</span>
                </div>
                {/* day tabs */}
                <div style={{ display: "flex", gap: 2 }}>
                  {days.map(d => (
                    <button key={d} onClick={() => { setActiveDay(d); setEditingBlock(null); }} style={{ flex: 1, padding: "3px 0", borderRadius: 4, fontSize: 9, border: "none", cursor: "pointer", background: activeDay === d ? GOLD : "#222", color: activeDay === d ? DARK : MUTED, fontWeight: activeDay === d ? 500 : 400 }}>{d}</button>
                  ))}
                </div>
                {/* blocks */}
                {blocks.map(block => (
                  <div key={block} style={{ background: CARD, borderRadius: 8, padding: "7px 8px", borderLeft: `2px solid ${blockColors[block]}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                      <span style={{ fontSize: 9, fontWeight: 500, color: blockColors[block] }}>{block}</span>
                      <button onClick={() => handleEdit(block)} style={{ fontSize: 8, background: "transparent", border: `0.5px solid ${blockColors[block]}`, color: blockColors[block], borderRadius: 4, padding: "1px 6px", cursor: "pointer" }}>Editar</button>
                    </div>
                    {editingBlock === block ? (
                      <textarea
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                        style={{ width: "100%", background: "#222", border: `0.5px solid ${GOLD}`, borderRadius: 4, color: WHITE, fontSize: 8, padding: "4px 5px", resize: "none", height: 40, fontFamily: "var(--font-sans)" }}
                      />
                    ) : (
                      <div style={{ fontSize: 8, color: "#aaa", lineHeight: 1.5 }}>{plan[activeDay][block]}</div>
                    )}
                  </div>
                ))}
                {/* save btn */}
                <button onClick={handleSave} style={{ background: saved ? "#3B6D11" : GOLD, color: saved ? WHITE : DARK, border: "none", borderRadius: 7, padding: "7px 0", fontSize: 10, fontWeight: 500, cursor: "pointer", transition: "background 0.3s" }}>
                  {saved ? "Plan guardado ✓" : "Guardar plan del día"}
                </button>
              </div>
              {/* nav */}
              <div style={{ background: "#111", borderTop: "0.5px solid #2C2C2C", display: "flex", justifyContent: "space-around", padding: "5px 0" }}>
                {[["ti-users", false], ["ti-calendar-event", true], ["ti-chart-bar", false], ["ti-bell", false]].map(([icon, on], i) => (
                  <div key={i} style={{ fontSize: 16, color: on ? GOLD : "#555", display: "flex", alignItems: "center" }}>
                    <i className={`ti ${icon}`} aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div style={{ flex: 1, minWidth: 240, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "12px 14px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 8 }}>Cómo funciona este simulador</div>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
                Toca los tabs <span style={{ color: GOLD, fontWeight: 500 }}>L M X J V</span> para cambiar de día.<br />
                Toca <span style={{ color: GOLD, fontWeight: 500 }}>Editar</span> en cualquier bloque para modificar el contenido.<br />
                El campo se activa con borde dorado — igual que en Figma.<br />
                Toca <span style={{ color: GOLD, fontWeight: 500 }}>Guardar</span> para confirmar — el botón cambia a verde.
              </div>
            </div>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "12px 14px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 8 }}>Color por bloque</div>
              {blocks.map(b => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                  <div style={{ width: 3, height: 22, background: blockColors[b], borderRadius: 2 }} />
                  <span style={{ fontSize: 12, color: "var(--color-text-primary)", flex: 1 }}>{b}</span>
                  <span style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-mono)" }}>{blockColors[b]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LAYERS */}
      {activeTab === "layers" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "12px 14px" }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 10 }}>Estructura completa de capas</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 2, color: "var(--color-text-secondary)" }}>
              {[
                ["Frame", "C5 · Editor de plan", GOLD, 0],
                ["Frame", "header (Fix position)", "#85B7EB", 1],
                ["Text", "app-title", MUTED, 2],
                ["Component", "badge-semana", MUTED, 2],
                ["Frame", "scroll-content (Vertical scroll)", "#85B7EB", 1],
                ["Component", "athlete-selector", MUTED, 2],
                ["Component", "day-tabs", MUTED, 2],
                ["Component", "block-card · Calentamiento", "#185FA5", 2],
                ["Component", "block-card · Fortalecimiento", "#3B6D11", 2],
                ["Component", "block-card · Musculación", "#854F0B", 2],
                ["Component", "block-card · WOD", "#A32D2D", 2],
                ["Component", "btn-guardar", GOLD, 2],
                ["Frame", "nav-bar (Fix position)", "#85B7EB", 1],
              ].map(([type, name, color, indent], i) => (
                <div key={i} style={{ paddingLeft: indent * 18, display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: MUTED, fontSize: 11 }}>{indent > 0 ? "└─" : ""}</span>
                  <span style={{ fontSize: 10, background: "var(--color-background-secondary)", padding: "0 5px", borderRadius: 4, color: MUTED }}>{type}</span>
                  <span style={{ color, fontWeight: indent === 0 ? 500 : 400 }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "var(--color-background-secondary)", borderLeft: "2px solid " + GOLD, padding: "10px 14px", borderRadius: "0 8px 8px 0" }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>Componentes a crear en Figma</div>
            {[
              ["block-card", "variantes: Default / Editing / Saved — 3 estados"],
              ["day-tab", "variantes: Active / Inactive — Smart Animate entre días"],
              ["athlete-selector", "variantes: Selected / Unselected — borde dorado al activar"],
              ["btn-guardar", "variantes: Default / Saving / Saved — feedback visual"],
            ].map(([name, desc]) => (
              <div key={name} style={{ display: "flex", gap: 8, padding: "5px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                <span style={{ fontSize: 12, color: GOLD, fontFamily: "var(--font-mono)", minWidth: 130 }}>{name}</span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEPS */}
      {activeTab === "steps" && (
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
          {/* step nav */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
            {steps.map((s, i) => (
              <button key={s.id} onClick={() => setActiveStep(i)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: activeStep === i ? "#2a1f00" : "var(--color-background-secondary)", textAlign: "left" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: activeStep === i ? GOLD : "var(--color-background-primary)", border: `0.5px solid ${activeStep === i ? GOLD : "var(--color-border-secondary)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, color: activeStep === i ? DARK : MUTED, flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 12, color: activeStep === i ? GOLD : "var(--color-text-secondary)" }}>{s.title.split("·")[1]?.trim()}</span>
              </button>
            ))}
          </div>
          {/* step detail */}
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 12 }}>{steps[activeStep].title}</div>
              {steps[activeStep].content.map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                  <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{label}</span>
                  <span style={{ fontSize: 12, color: "var(--color-text-primary)", fontWeight: 500, textAlign: "right", maxWidth: "55%" }}>{value}</span>
                </div>
              ))}
              <div style={{ background: "var(--color-background-secondary)", borderLeft: `2px solid ${GOLD}`, padding: "8px 12px", borderRadius: "0 6px 6px 0", marginTop: 12 }}>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>{steps[activeStep].tip}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                {activeStep > 0 && <button onClick={() => setActiveStep(s => s - 1)} style={{ flex: 1, padding: "7px 0", border: "0.5px solid var(--color-border-secondary)", borderRadius: 8, background: "transparent", color: "var(--color-text-secondary)", cursor: "pointer", fontSize: 12 }}>← Anterior</button>}
                {activeStep < steps.length - 1 && <button onClick={() => setActiveStep(s => s + 1)} style={{ flex: 1, padding: "7px 0", border: "none", borderRadius: 8, background: GOLD, color: DARK, cursor: "pointer", fontSize: 12, fontWeight: 500 }}>Siguiente →</button>}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
