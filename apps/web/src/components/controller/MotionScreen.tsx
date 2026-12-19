import { Frame } from "./Frame";

const states = {
  "not-asked": {
    label: "Permission needed",
    title: "Enable motion",
    message: "Your phone’s tilt and swings become game moves. Tap below, then choose Allow.",
    icon: "◎",
    tone: "var(--color-accent)",
    action: "Enable motion controls",
  },
  granted: {
    label: "Motion enabled",
    title: "Motion is on",
    message: "Motion input is active. Calibrate to align your controller with the TV.",
    icon: "✓",
    tone: "#20d5bc",
    action: "Continue to calibrate",
  },
  denied: {
    label: "Access denied",
    title: "Motion blocked",
    message: "Allow motion access in your browser settings, then return here and retry.",
    icon: "⊘",
    tone: "#ff606b",
    action: "Try again",
    help: "How to fix",
  },
  unsupported: {
    label: "Unsupported",
    title: "Motion not supported",
    message:
      "This device or browser doesn’t support motion control. Open the room link on a supported phone.",
    icon: "?",
    tone: "#fb923c",
    action: "Get help",
  },
  unavailable: {
    label: "Sensor unavailable",
    title: "No motion data",
    message:
      "Keep this page open and move your phone gently. If there’s still no signal, reload and retry.",
    icon: "⚠",
    tone: "var(--color-accent)",
    action: "Retry",
    help: "Get help",
  },
};
export type MotionState = keyof typeof states;
interface MotionProps {
  state: MotionState;
  onEnableMotion: () => void;
  onRetry: () => void;
  onContinue: () => void;
  onHelp: () => void;
}

export function MotionScreen({ state, onEnableMotion, onRetry, onContinue, onHelp }: MotionProps) {
  const info = states[state];
  const actions = {
    "not-asked": onEnableMotion,
    denied: onRetry,
    unavailable: onRetry,
    granted: onContinue,
    unsupported: onHelp,
  };
  return (
    <Frame title="MOTION BAY" step="02">
      <section className="deck flex">
        <div className="instrument w-[29%]" aria-hidden>
          <span className="dial" style={{ color: info.tone }}>
            {info.icon}
          </span>
          MOTION INPUT
        </div>
        <div className="readout">
          <span className="indicator">
            <span style={{ color: info.tone }}>●</span> {info.label}
          </span>
          <h2>{info.title}</h2>
          <p>{info.message}</p>
          <div className="flex gap-3">
            <button className="action flex-1" onClick={actions[state]}>
              {info.action}
            </button>
            {"help" in info && (
              <button className="action secondary flex-1" onClick={onHelp}>
                {info.help}
              </button>
            )}
          </div>
        </div>
      </section>
    </Frame>
  );
}
