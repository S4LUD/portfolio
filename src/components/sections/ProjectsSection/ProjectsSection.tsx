import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  Blocks,
  BrainCircuit,
  Cable,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Server,
  Smartphone,
  X,
} from "lucide-react";
import { projectFilters, projects } from "../../../data/portfolioData";
import {
  chipClass,
  contentWidthClass,
  sectionTitleClass,
  strongBadgeClass,
  subtleBadgeClass,
  subtlePanelClass,
} from "../../ui/shared/uiClasses";
import { useInView } from "../../../hooks/useInView";

const projectTypeMeta = {
  Mobile: {
    icon: Smartphone,
    iconClass: "text-[var(--cat-mobile)]",
    profileLabel: "Mobile-first build",
    glowVar: "var(--project-glow-mobile)",
    badgeVar: "var(--project-badge-mobile)",
  },
  Web: {
    icon: Globe,
    iconClass: "text-[var(--cat-web)]",
    profileLabel: "Web platform",
    glowVar: "var(--project-glow-web)",
    badgeVar: "var(--project-badge-web)",
  },
  Automation: {
    icon: Cable,
    iconClass: "text-[var(--cat-automation)]",
    profileLabel: "Integration system",
    glowVar: "var(--project-glow-automation)",
    badgeVar: "var(--project-badge-automation)",
  },
  Backend: {
    icon: Server,
    iconClass: "text-[var(--cat-backend)]",
    profileLabel: "Backend system",
    glowVar: "var(--project-glow-backend)",
    badgeVar: "var(--project-badge-backend)",
  },
};

const featuredFocusPoints = {
  "sulit-o-budol": [
    "MapLibre & Nav",
    "Rust Axum API",
    "Barkada Plans",
    "Owner Studio",
  ],
  "crewza": [
    "Expo mobile",
    "Subscriptions",
    "Messaging",
    "Admin CRM",
  ],
  "quantum-nexus": [
    "Game systems",
    "AI turns",
    "Realtime-ready",
    "Multilingual",
  ],
  "medical-avenue": [
    "Native flows",
    "Secure access",
    "Notifications",
    "Mobile infra",
  ],
  "medical-avenue-core": [
    "Admin tooling",
    "Structured data",
    "Auth flows",
    "Web ops",
  ],
  "ghl-xendit-backend-v2": [
    "OAuth flow",
    "Webhooks",
    "Checkout",
    "Outbox delivery",
  ],
};

function getProjectMeta(type) {
  return projectTypeMeta[type] ?? projectTypeMeta.Web;
}

function clampChannel(value) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function rgbaFromColor(color, alpha) {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function sampleAmbientColors(image) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) {
    return null;
  }

  const sampleWidth = 48;
  const sampleHeight = Math.max(
    64,
    Math.round((image.naturalHeight / image.naturalWidth) * sampleWidth),
  );
  canvas.width = sampleWidth;
  canvas.height = sampleHeight;
  context.drawImage(image, 0, 0, sampleWidth, sampleHeight);

  const { data } = context.getImageData(0, 0, sampleWidth, sampleHeight);
  const left = { r: 0, g: 0, b: 0, count: 0 };
  const right = { r: 0, g: 0, b: 0, count: 0 };
  const center = { r: 0, g: 0, b: 0, count: 0 };

  for (let y = 0; y < sampleHeight; y += 1) {
    for (let x = 0; x < sampleWidth; x += 1) {
      const offset = (y * sampleWidth + x) * 4;
      const alpha = data[offset + 3];

      if (alpha < 12) {
        continue;
      }

      const red = data[offset];
      const green = data[offset + 1];
      const blue = data[offset + 2];
      const brightness = red + green + blue;

      if (brightness < 28) {
        continue;
      }

      const saturation =
        Math.max(red, green, blue) - Math.min(red, green, blue);
      const weight = 1 + saturation / 255;
      let target = center;

      if (x < sampleWidth * 0.28) {
        target = left;
      } else if (x > sampleWidth * 0.72) {
        target = right;
      }

      target.r += red * weight;
      target.g += green * weight;
      target.b += blue * weight;
      target.count += weight;
    }
  }

  const fallback = { r: 161, g: 161, b: 170 };
  const normalize = (bucket, tint) => {
    if (!bucket.count) {
      return tint;
    }

    return {
      r: clampChannel((bucket.r / bucket.count) * 1.12 + tint.r * 0.18),
      g: clampChannel((bucket.g / bucket.count) * 1.12 + tint.g * 0.18),
      b: clampChannel((bucket.b / bucket.count) * 1.12 + tint.b * 0.18),
    };
  };

  return {
    left: normalize(left, { r: 190, g: 104, b: 255 }),
    right: normalize(right, { r: 40, g: 198, b: 255 }),
    center: normalize(center, fallback),
  };
}

const projectSurfaceClass = `${subtlePanelClass} rounded-[20px] shadow-[0_18px_40px_var(--project-panel-shadow),inset_0_1px_0_var(--project-panel-inset)]`;

const automationWorkflowMain = [
  { app: "Google Forms", kind: "Trigger", title: "New Form Response" },
  { app: "Filter by Zapier", kind: "Filter", title: "Filter conditions" },
  { app: "Formatter by Zapier", kind: "Formatter", title: "Text" },
  { app: "Code by Zapier", kind: "Code", title: "Run Javascript" },
  { app: "Airtable", kind: "Lookup", title: "Find Record" },
  { app: "Filter by Zapier", kind: "Filter", title: "Filter conditions" },
  { app: "Airtable", kind: "Create", title: "Create Record" },
  { app: "Formatter by Zapier", kind: "Utilities", title: "Utilities" },
  { app: "Paths", kind: "Router", title: "Split into paths" },
];

const automationWorkflowBranches = [
  {
    title: "Path A",
    steps: [
      { app: "Paths", kind: "Router", title: "Split into paths" },
      { app: "Airtable", kind: "Update", title: "Update Record" },
      { app: "Slack", kind: "Notify", title: "Send Channel Message" },
      { app: "Airtable", kind: "Update", title: "Update Record" },
      { app: "Gmail", kind: "Send", title: "Send Email" },
    ],
  },
  {
    title: "Path B",
    steps: [
      { app: "Paths", kind: "Router", title: "Split into paths" },
      { app: "Airtable", kind: "Update", title: "Update Record" },
      { app: "Airtable", kind: "Lookup", title: "Find Record" },
      { app: "Filter by Zapier", kind: "Filter", title: "Filter conditions" },
      { app: "Airtable", kind: "Update", title: "Update Record" },
    ],
  },
];

const workflowStepMeta = {
  "Google Forms": { badge: "var(--ok-soft)" },
  "Filter by Zapier": { badge: "var(--warn-soft)" },
  "Formatter by Zapier": { badge: "var(--danger-soft)" },
  "Code by Zapier": { badge: "var(--accent-soft)" },
  Airtable: { badge: "var(--warn-soft)" },
  Paths: { badge: "var(--button-subtle-bg)" },
  Slack: { badge: "var(--chip-bg)" },
  Gmail: { badge: "var(--danger-soft)" },
}

function getWorkflowStepMeta(app) {
  return (
    workflowStepMeta[app] ?? {
      badge: "var(--accent-soft)",
    }
  );
}

function WorkflowNode({ step, compact = false }) {
  const meta = getWorkflowStepMeta(step.app);

  return (
    <div className="flex flex-col items-center">
      <div
        className={`rounded-[10px] border border-[var(--project-panel-border)] bg-[var(--input-bg)] px-2 py-1.5 text-left shadow-[0_10px_24px_var(--soft-shadow),inset_0_1px_0_var(--project-panel-inset)] ${
          compact ? "w-[10.5rem]" : "min-w-[8.5rem]"
        }`}
      >
        <div className="mb-1 flex items-center justify-between gap-2">
          <span
            className="inline-flex rounded-[6px] px-1.5 py-0.5 text-[0.55rem] font-bold text-[var(--text-soft)]"
            style={{ backgroundColor: meta.badge }}
          >
            {step.app}
          </span>
          <span className="text-[0.8rem] text-[var(--text-faint)]">⋮</span>
        </div>
        <p className="m-0 text-[0.72rem] font-semibold text-[var(--text-strong)]">
          {step.title}
        </p>
        <p className="mt-0.5 mb-0 text-[0.58rem] text-[var(--text-faint)]">
          {step.kind}
        </p>
      </div>
    </div>
  );
}

function AutomationWorkflowPreview() {
  return (
    <div className="rounded-[14px] bg-linear-to-br from-[var(--input-bg)] to-[var(--project-panel-bg)] p-3 shadow-[inset_0_1px_0_var(--project-panel-inset)]">
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[30rem] sm:min-w-[34rem]">
          <div className="mx-auto flex max-w-[10.5rem] flex-col items-center">
            {automationWorkflowMain.map((step, index) => (
              <div
                key={`${step.app}-${step.title}`}
                className="flex w-full flex-col items-center"
              >
                <WorkflowNode step={step} />
                {index < automationWorkflowMain.length - 1 ? (
                  <div className="my-1.5 flex h-4 items-center">
                    <span className="h-full w-px bg-[var(--workflow-line)]/55" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center">
            <div className="h-4 w-px bg-[var(--workflow-line)]/55" />
          </div>

          <div className="mx-auto w-[22.5rem]">
            <div className="flex items-center justify-center">
              <div className="relative h-px w-full bg-[var(--workflow-line)]/55">
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-6">
              {automationWorkflowBranches.map((branch) => (
                <div key={branch.title} className="flex w-[10.5rem] shrink-0 flex-col items-center">
                  <div className="mb-1.5 flex w-full justify-center">
                    <span className="inline-flex rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                      {branch.title}
                    </span>
                  </div>
                  <div className="grid w-full justify-items-center gap-1.5">
                    {branch.steps.map((step, index) => (
                      <div key={`${branch.title}-${step.app}-${step.title}`} className="w-full">
                        {index > 0 ? (
                          <div className="mb-1.5 flex h-3 items-center justify-center">
                            <span className="h-full w-px bg-[var(--workflow-line)]/55" />
                          </div>
                        ) : null}
                        <WorkflowNode step={step} compact />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowPreviewModal({ open, onClose }) {
  if (!open) {
    return null;
  }

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--gallery-backdrop)] p-4 backdrop-blur-[10px] max-sm:p-2">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0"
        aria-label="Close workflow preview"
      />

      <div className="relative z-[1] inline-flex max-h-[92vh] w-[min(100%,68rem)] flex-col p-3 sm:p-4">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
          aria-label="Close workflow preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 pr-12">
          <p className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-[var(--gallery-title-text)]">
            Lead Intake & Routing Automation
          </p>
          <p className="mt-1 mb-0 text-[0.95rem] text-[var(--gallery-meta-text)]">
            Workflow Preview
          </p>
        </div>

        <div className="overflow-auto pr-1">
          <AutomationWorkflowPreview />
        </div>
      </div>
    </div>
  );
}

function SnapshotGalleryModal({ onClose, project }) {
  const [activeSnapshot, setActiveSnapshot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [galleryAmbient, setGalleryAmbient] = useState(null);
  const snapshots = useMemo(() => project.snapshotImages ?? [], [project.snapshotImages]);

  useEffect(() => {
    if (snapshots.length <= 1 || isPaused) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveSnapshot((current) => (current + 1) % snapshots.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [isPaused, snapshots.length]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (snapshots.length <= 1) {
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveSnapshot((current) => (current + 1) % snapshots.length);
      } else if (event.key === "ArrowLeft") {
        setActiveSnapshot(
          (current) => (current - 1 + snapshots.length) % snapshots.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, snapshots.length]);

  useEffect(() => {
    if (!snapshots.length) {
      return undefined;
    }

    let cancelled = false;
    const image = new window.Image();

    image.onload = () => {
      if (!cancelled) {
        setGalleryAmbient(sampleAmbientColors(image));
      }
    };

    image.onerror = () => {
      if (!cancelled) {
        setGalleryAmbient(null);
      }
    };

    image.src = snapshots[activeSnapshot];

    return () => {
      cancelled = true;
    };
  }, [activeSnapshot, snapshots]);

  const showPreviousSnapshot = () => {
    setActiveSnapshot((current) => (current - 1 + snapshots.length) % snapshots.length);
  };

  const showNextSnapshot = () => {
    setActiveSnapshot((current) => (current + 1) % snapshots.length);
  };

  if (!snapshots.length) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--gallery-backdrop)] p-4 backdrop-blur-[10px] max-sm:p-2">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0"
        aria-label={`Close ${project.title} gallery`}
      />

      <div className="relative z-[1] inline-flex max-w-full flex-col p-4 max-sm:p-3">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
          aria-label={`Close ${project.title} gallery`}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 pr-12">
          <p className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-[var(--gallery-title-text)]">
            {project.title}
          </p>
          <p className="mt-1 mb-0 text-[0.95rem] text-[var(--gallery-meta-text)]">
            Screenshot {activeSnapshot + 1} of {snapshots.length}
          </p>
        </div>

        <div
          className="flex justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative max-w-full px-14 max-sm:w-full max-sm:px-10">
            {snapshots.length > 1 ? (
              <button
                type="button"
                onClick={showPreviousSnapshot}
                className="absolute top-1/2 left-0 z-[2] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
                aria-label={`Show previous ${project.title} screenshot`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            ) : null}

            <div className="pointer-events-none absolute inset-x-6 top-1/2 z-0 h-[70vh] -translate-y-1/2 blur-[110px] max-sm:inset-x-3 max-sm:h-[60vh]">
              <div
                className="absolute top-[10%] left-0 h-[54%] w-[54%] rounded-full"
                style={{
                  backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.left ?? { r: 190, g: 104, b: 255 }, 0.7)} 0%, ${rgbaFromColor(galleryAmbient?.left ?? { r: 190, g: 104, b: 255 }, 0.28)} 36%, transparent 74%)`,
                }}
              />
              <div
                className="absolute top-[14%] right-0 h-[54%] w-[54%] rounded-full"
                style={{
                  backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.right ?? { r: 40, g: 198, b: 255 }, 0.62)} 0%, ${rgbaFromColor(galleryAmbient?.right ?? { r: 40, g: 198, b: 255 }, 0.24)} 36%, transparent 74%)`,
                }}
              />
              <div
                className="absolute inset-x-[18%] bottom-[6%] h-[34%] rounded-full"
                style={{
                  backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.center ?? { r: 161, g: 161, b: 170 }, 0.34)} 0%, ${rgbaFromColor(galleryAmbient?.center ?? { r: 161, g: 161, b: 170 }, 0.12)} 44%, transparent 78%)`,
                }}
              />
            </div>

            <div className="mx-auto flex max-h-[74vh] max-w-[min(100vw-8rem,70rem)] items-center justify-center overflow-hidden rounded-[22px] p-2 max-sm:max-h-[70vh] max-sm:max-w-[calc(100vw-5rem)]">
              <img
                src={snapshots[activeSnapshot]}
                alt={`${project.title} screenshot ${activeSnapshot + 1}`}
                className="block max-h-[calc(74vh-1rem)] max-w-full object-contain max-sm:max-h-[calc(70vh-1rem)]"
                draggable="false"
              />
            </div>

            {snapshots.length > 1 ? (
              <button
                type="button"
                onClick={showNextSnapshot}
                className="absolute top-1/2 right-0 z-[2] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
                aria-label={`Show next ${project.title} screenshot`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : null}
          </div>
        </div>

        {snapshots.length > 1 ? (
          <div className="mt-4 flex items-center justify-center gap-2">
            {snapshots.map((imageSrc, index) => (
              <button
                key={`${imageSrc}-gallery-dot-${index}`}
                type="button"
                onClick={() => setActiveSnapshot(index)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  activeSnapshot === index
                    ? "w-6 bg-[var(--accent-strong)]"
                    : "w-2.5 bg-[var(--indicator-muted)]"
                }`}
                aria-label={`Show ${project.title} screenshot ${index + 1}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function FeaturedProjectCard({
  featuredProject,
  featuredMeta,
  featuredFocus,
  onOpenWorkflowPreview,
}) {
  const [activeSnapshot, setActiveSnapshot] = useState(0);
  const [isSnapshotPaused, setIsSnapshotPaused] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryAmbient, setGalleryAmbient] = useState(null);

  const featuredSnapshots = useMemo(
    () => featuredProject.snapshotImages ?? [],
    [featuredProject.snapshotImages],
  );

  useEffect(() => {
    if (featuredSnapshots.length <= 1 || isSnapshotPaused || isGalleryOpen) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveSnapshot((current) => (current + 1) % featuredSnapshots.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [featuredSnapshots.length, isGalleryOpen, isSnapshotPaused]);

  useEffect(() => {
    if (!isGalleryOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsGalleryOpen(false);
        return;
      }

      if (featuredSnapshots.length <= 1) {
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveSnapshot(
          (current) => (current + 1) % featuredSnapshots.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveSnapshot(
          (current) =>
            (current - 1 + featuredSnapshots.length) % featuredSnapshots.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [featuredSnapshots.length, isGalleryOpen]);

  useEffect(() => {
    if (!featuredSnapshots.length) {
      return undefined;
    }

    let cancelled = false;
    const image = new window.Image();

    image.onload = () => {
      if (cancelled) {
        return;
      }

      setGalleryAmbient(sampleAmbientColors(image));
    };

    image.onerror = () => {
      if (!cancelled) {
        setGalleryAmbient(null);
      }
    };

    image.src = featuredSnapshots[activeSnapshot];

    return () => {
      cancelled = true;
    };
  }, [activeSnapshot, featuredSnapshots]);

  const showPreviousSnapshot = () => {
    setActiveSnapshot(
      (current) =>
        (current - 1 + featuredSnapshots.length) % featuredSnapshots.length,
    );
  };

  const showNextSnapshot = () => {
    setActiveSnapshot((current) => (current + 1) % featuredSnapshots.length);
  };

  return (
    <>
      <article
        className={`${projectSurfaceClass} relative mb-4 overflow-hidden p-5 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_var(--project-panel-shadow)] max-sm:p-4`}
      >
        <div
          style={{
            opacity: "var(--project-glow-opacity)",
            backgroundImage: featuredMeta?.glowVar,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-28 blur-2xl"
        />

        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.82fr)]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={strongBadgeClass}>{featuredProject.type}</span>
              <span className={subtleBadgeClass}>
                {featuredProject.engagement}
              </span>
            </div>

            <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                <div
                  className={`inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-[18px] border border-[var(--panel-border)] bg-[var(--button-subtle-bg)] shadow-[0_12px_24px_var(--soft-shadow)] ${featuredMeta?.iconClass ?? ""}`}
                  style={{ backgroundImage: featuredMeta?.badgeVar }}
                >
                {featuredMeta?.icon ? (
                  <featuredMeta.icon className="h-6 w-6" />
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                <p className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  {featuredMeta?.profileLabel}
                </p>
                <div className="mt-2 mb-3 flex flex-wrap items-center gap-2.5">
                  <h3 className="m-0 text-[1.4rem] leading-[1.08] font-bold text-[var(--text-strong)] sm:text-[1.55rem] md:text-[1.65rem]">
                    {featuredProject.title}
                  </h3>
                  {featuredProject.playStoreUrl || featuredProject.externalUrl ? (
                    <div className="flex items-center gap-2">
                      {featuredProject.playStoreUrl ? (
                        <a
                          href={featuredProject.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Download ${featuredProject.title} on Google Play`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--button-subtle-bg)] text-[var(--button-subtle-text)] shadow-[inset_0_1px_0_var(--project-panel-inset)] transition-colors hover:bg-[var(--theme-toggle-hover-bg)]"
                          aria-label={`${featuredProject.title} on Google Play`}
                        >
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
                          </svg>
                        </a>
                      ) : null}
                      {featuredProject.externalUrl ? (
                        <a
                          href={featuredProject.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Visit ${featuredProject.title} website`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--button-subtle-bg)] text-[var(--button-subtle-text)] shadow-[inset_0_1px_0_var(--project-panel-inset)] transition-colors hover:bg-[var(--theme-toggle-hover-bg)]"
                          aria-label={`Open ${featuredProject.title} website`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
                <p className="m-0 max-w-[42rem] text-[1rem] leading-8 text-[var(--text-muted)]">
                  {featuredProject.summary}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-5">
              <div>
                <p className="mb-1.5 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  What it is
                </p>
                <p className="m-0 text-[0.96rem] leading-7 text-[var(--text-muted)]">
                  {featuredProject.challenge}
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  What I built
                </p>
                <p className="m-0 text-[0.96rem] leading-7 text-[var(--text-muted)]">
                  {featuredProject.solution}
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  Why it matters
                </p>
                <p className="m-0 text-[0.96rem] leading-7 text-[var(--text-muted)]">
                  {featuredProject.outcome}
                </p>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-3.5 self-start">
            <div className={`${subtlePanelClass} rounded-[16px] p-4 sm:p-5`}>
              <div className="grid gap-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[10px] bg-[var(--input-bg)] px-4 py-3 shadow-[inset_0_1px_0_var(--project-panel-inset)]">
                    <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                      Type
                    </p>
                    <p className="mt-1 m-0 text-[0.95rem] font-semibold text-[var(--text-strong)]">
                      {featuredProject.type}
                    </p>
                  </div>

                  <div className="rounded-[10px] bg-[var(--input-bg)] px-4 py-3 shadow-[inset_0_1px_0_var(--project-panel-inset)]">
                    <p className="m-0 text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                      Origin
                    </p>
                    <p className="mt-1 m-0 text-[0.95rem] font-semibold text-[var(--text-strong)]">
                      {featuredProject.engagement}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="m-0 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                    Focus
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {featuredFocus.map((item) => (
                      <div
                        key={item}
                        className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-[var(--input-bg)] px-3.5 text-[0.88rem] font-semibold text-[var(--text-soft)] shadow-[inset_0_1px_0_var(--project-panel-inset)]"
                      >
                        <BrainCircuit className="h-4 w-4 text-[var(--button-subtle-text)]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="m-0 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                    Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {featuredProject.stack.map((item) => (
                      <span key={item} className={chipClass}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {featuredProject.sidePanel === "snapshot" ? (
              <div className={`${subtlePanelClass} rounded-[20px] p-4 sm:p-5`}>
                <p className="mb-2 text-[0.85rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  Screens
                </p>
                  <div className="rounded-[16px] p-0 sm:p-2">
                  {featuredSnapshots.length ? (
                    <div className="mb-4">
                      <button
                        type="button"
                        onClick={() => setIsGalleryOpen(true)}
                        className="group block w-full overflow-hidden rounded-[14px] bg-[var(--input-bg)] shadow-[inset_0_1px_0_var(--project-panel-inset)]"
                        aria-label={`Open ${featuredProject.title} screenshot gallery`}
                      >
                        <div className="relative aspect-[16/9] overflow-hidden">
                          <img
                            src={featuredSnapshots[0]}
                            alt={`${featuredProject.title} screen preview`}
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                            draggable="false"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[rgba(9,9,11,0.78)] via-[rgba(9,9,11,0.18)] to-transparent" />
                          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3">
                            <div className="text-left">
                              <p className="m-0 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-white/80">
                                {featuredProject.title}
                              </p>
                              <p className="mt-1 mb-0 text-[0.84rem] font-semibold text-white">
                                {featuredProject.snapshotCaption ?? `${featuredSnapshots.length} app screens`}
                              </p>
                            </div>
                            <span className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full bg-[rgba(255,255,255,0.16)] px-3 text-[0.78rem] font-semibold text-white backdrop-blur-[6px]">
                              Open Gallery
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  ) : null}

                  <p className="m-0 text-[0.95rem] leading-7 text-[var(--text-muted)]">
                    {featuredProject.snapshotDescription ?? `UI flow and in-app screens from ${featuredProject.title}.`}
                  </p>
                </div>
              </div>
            ) : featuredProject.sidePanel === "client-note" ? (
              <div className={`${subtlePanelClass} rounded-[20px] p-4 sm:p-5`}>
                <p className="mb-2 text-[0.85rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  Client Scope
                </p>
                <p className="m-0 text-[0.96rem] leading-7 text-[var(--text-muted)]">
                  {featuredProject.clientNote}
                </p>
              </div>
            ) : featuredProject.sidePanel === "workflow" ? (
              <div className={`${subtlePanelClass} rounded-[20px] p-4 sm:p-5`}>
                <p className="mb-2 text-[0.85rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
                  Workflow Preview
                </p>
                <button
                  type="button"
                  onClick={onOpenWorkflowPreview}
                  className="block w-full text-left"
                  aria-label="Open workflow preview"
                >
                  <AutomationWorkflowPreview />
                </button>
                <p className="mt-4 m-0 text-[0.95rem] leading-7 text-[var(--text-muted)]">
                  Structured intake, routing, and follow-up logic across form capture, Airtable operations, internal alerts, and outbound email.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </article>

      {isGalleryOpen && featuredSnapshots.length ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--gallery-backdrop)] p-4 backdrop-blur-[10px] max-sm:p-2">
          <button
            type="button"
            onClick={() => setIsGalleryOpen(false)}
            className="absolute inset-0"
            aria-label={`Close ${featuredProject.title} screenshot gallery`}
          />

          <div className="relative z-[1] inline-flex max-w-full flex-col p-4 max-sm:p-3">
            <button
              type="button"
              onClick={() => setIsGalleryOpen(false)}
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
              aria-label={`Close ${featuredProject.title} screenshot gallery`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 pr-12">
              <p className="m-0 text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-[var(--gallery-title-text)]">
                {featuredProject.title}
              </p>
              <p className="mt-1 mb-0 text-[0.95rem] text-[var(--gallery-meta-text)]">
                Screenshot {activeSnapshot + 1} of {featuredSnapshots.length}
              </p>
            </div>

            <div
              className="flex justify-center"
              onMouseEnter={() => setIsSnapshotPaused(true)}
              onMouseLeave={() => setIsSnapshotPaused(false)}
            >
              <div className="relative max-w-full px-14 max-sm:w-full max-sm:px-10">
                {featuredSnapshots.length > 1 ? (
                  <button
                    type="button"
                    onClick={showPreviousSnapshot}
                    className="absolute top-1/2 left-0 z-[2] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
                    aria-label={`Show previous ${featuredProject.title} screenshot`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                ) : null}

                <div className="pointer-events-none absolute inset-x-6 top-1/2 z-0 h-[70vh] -translate-y-1/2 blur-[110px] max-sm:inset-x-3 max-sm:h-[60vh]">
                  <div
                    className="absolute top-[10%] left-0 h-[54%] w-[54%] rounded-full"
                    style={{
                      backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.left ?? { r: 190, g: 104, b: 255 }, 0.7)} 0%, ${rgbaFromColor(galleryAmbient?.left ?? { r: 190, g: 104, b: 255 }, 0.28)} 36%, transparent 74%)`,
                    }}
                  />
                  <div
                    className="absolute top-[14%] right-0 h-[54%] w-[54%] rounded-full"
                    style={{
                      backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.right ?? { r: 40, g: 198, b: 255 }, 0.62)} 0%, ${rgbaFromColor(galleryAmbient?.right ?? { r: 40, g: 198, b: 255 }, 0.24)} 36%, transparent 74%)`,
                    }}
                  />
                  <div
                    className="absolute inset-x-[18%] bottom-[6%] h-[34%] rounded-full"
                    style={{
                      backgroundImage: `radial-gradient(circle, ${rgbaFromColor(galleryAmbient?.center ?? { r: 161, g: 161, b: 170 }, 0.34)} 0%, ${rgbaFromColor(galleryAmbient?.center ?? { r: 161, g: 161, b: 170 }, 0.12)} 44%, transparent 78%)`,
                    }}
                  />
                </div>

                <div className="mx-auto flex max-h-[74vh] max-w-[min(100vw-8rem,70rem)] items-center justify-center overflow-hidden rounded-[22px] p-2 max-sm:max-h-[70vh] max-sm:max-w-[calc(100vw-5rem)]">
                  <img
                    src={featuredSnapshots[activeSnapshot]}
                    alt={`${featuredProject.title} screenshot ${activeSnapshot + 1}`}
                    className="block max-h-[calc(74vh-1rem)] max-w-full object-contain max-sm:max-h-[calc(70vh-1rem)]"
                    draggable="false"
                  />
                </div>

                {featuredSnapshots.length > 1 ? (
                  <button
                    type="button"
                    onClick={showNextSnapshot}
                    className="absolute top-1/2 right-0 z-[2] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--gallery-control-bg)] text-[var(--gallery-control-text)] shadow-[0_10px_24px_var(--soft-shadow)] backdrop-blur-[6px]"
                    aria-label={`Show next ${featuredProject.title} screenshot`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                ) : null}
              </div>
            </div>

            {featuredSnapshots.length > 1 ? (
              <div className="mt-4 flex items-center justify-center gap-2">
                {featuredSnapshots.map((imageSrc, index) => (
                  <button
                    key={`${imageSrc}-gallery-dot-${index}`}
                    type="button"
                    onClick={() => setActiveSnapshot(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      activeSnapshot === index
                        ? "w-6 bg-[var(--accent-strong)]"
                        : "w-2.5 bg-[var(--indicator-muted)]"
                    }`}
                    aria-label={`Show ${featuredProject.title} screenshot ${index + 1}`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

function GridProjectCard({ project, index, onOpenSnapshotGallery, onOpenWorkflowPreview }) {
  const [cardRef, cardInView] = useInView({ threshold: 0.05 });
  const meta = getProjectMeta(project.type);
  const Icon = meta.icon;
  const hasSnapshotGallery = Boolean(project.snapshotImages?.length);

  return (
    <article
      ref={cardRef}
      data-revealed={cardInView}
      className={`${projectSurfaceClass} reveal mb-4 inline-block w-full break-inside-avoid p-4 align-top transition-all duration-350 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_var(--project-panel-shadow)] md:p-[1.1rem]`}
      style={{ transitionDelay: `${(index % 6) * 80}ms` }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex h-9 w-9 items-center justify-center rounded-[14px] border border-[var(--panel-border)] ${meta.iconClass}`}
          style={{ backgroundImage: meta.badgeVar }}
        >
          <Icon className="h-4.5 w-4.5" />
        </span>
        <span className={strongBadgeClass}>{project.type}</span>
        <span className={subtleBadgeClass}>{project.engagement}</span>
      </div>

      <div className="mt-3.5 mb-2 flex items-start justify-between gap-3">
        <h3 className="m-0 text-[1.08rem] font-bold text-[var(--text-strong)]">
          {project.title}
        </h3>
        <div className="flex shrink-0 items-center gap-1.5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--button-subtle-bg)] text-[var(--button-subtle-text)] shadow-[inset_0_1px_0_var(--project-panel-inset)] transition-colors hover:bg-[var(--theme-toggle-hover-bg)]"
              aria-label={`${project.title} GitHub repository`}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
          ) : null}
          {project.playStoreUrl ? (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--button-subtle-bg)] text-[var(--button-subtle-text)] shadow-[inset_0_1px_0_var(--project-panel-inset)] transition-colors hover:bg-[var(--theme-toggle-hover-bg)]"
              aria-label={`${project.title} on Google Play`}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
              </svg>
            </a>
          ) : null}
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--button-subtle-bg)] text-[var(--button-subtle-text)] shadow-[inset_0_1px_0_var(--project-panel-inset)] transition-colors hover:bg-[var(--theme-toggle-hover-bg)]"
              aria-label={`${project.title} external link`}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
      <p className="m-0 text-[0.95rem] leading-7 text-[var(--text-muted)]">
        {project.summary}
      </p>

      <div className="mt-3.5 flex flex-wrap gap-2">
        {project.stack.map((item, stackIndex) => (
          <span
            key={item}
            className={`${chipClass} transition-all duration-300`}
            style={{
              transitionDelay: cardInView ? `${stackIndex * 40}ms` : '0ms',
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--project-panel-border)] pt-4">
        {hasSnapshotGallery ? (
          <button
            type="button"
            onClick={() => onOpenSnapshotGallery(project)}
            className="inline-flex cursor-pointer items-center gap-2 text-[0.84rem] font-semibold text-[var(--accent-text)] transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
          >
            <Blocks className="h-4 w-4 text-[var(--accent-text)]" />
            View image preview
          </button>
        ) : project.sidePanel === "workflow" ? (
          <button
            type="button"
            onClick={onOpenWorkflowPreview}
            className="inline-flex cursor-pointer items-center gap-2 text-[0.84rem] font-semibold text-[var(--accent-text)] transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
          >
            <Blocks className="h-4 w-4 text-[var(--accent-text)]" />
            View workflow preview
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 text-[0.84rem] font-semibold text-[var(--text-soft)]">
            <Blocks className="h-4 w-4 text-[var(--button-subtle-text)]" />
            {project.engagement === "Personal"
              ? "Independent build"
              : project.clientNote}
          </span>
        )}
      </div>
    </article>
  );
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);
  const [activeSnapshotProject, setActiveSnapshotProject] = useState(null);
  const filterRefs = useRef([]);
  const [sectionRef, sectionInView] = useInView({ threshold: 0.05 });

  useEffect(() => {
    if (!isWorkflowModalOpen && !activeSnapshotProject) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeSnapshotProject, isWorkflowModalOpen]);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => {
            const types = project.types ?? [project.type]
            return types.includes(activeFilter)
          }),
    [activeFilter],
  );

  const featuredProject =
    filteredProjects.find((project) => project.featured) ?? filteredProjects[0];
  const gridProjects = filteredProjects.filter(
    (project) => project.id !== featuredProject?.id,
  );

  const featuredMeta = featuredProject
    ? getProjectMeta(featuredProject.type)
    : null;
  const featuredFocus = featuredProject
    ? (featuredFocusPoints[featuredProject.id] ?? [])
    : [];

  const handleFilterKeyDown = (event, index) => {
    if (!projectFilters.length) {
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      filterRefs.current[(index + 1) % projectFilters.length]?.focus();
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      filterRefs.current[
        (index - 1 + projectFilters.length) % projectFilters.length
      ]?.focus();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      filterRefs.current[0]?.focus();
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      filterRefs.current[projectFilters.length - 1]?.focus();
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative px-3 sm:px-4 md:px-5 ${contentWidthClass}`}
    >
      <div
        className="reveal mb-4"
        data-revealed={sectionInView}
        style={{ transitionDelay: '0ms' }}
      >
        <h2 className={`${sectionTitleClass} max-w-[40rem]`}>
          Live projects across mobile, web, and automation.
        </h2>
      </div>

      <div
        className="reveal mb-4 flex flex-wrap gap-2.5"
        data-revealed={sectionInView}
        style={{ transitionDelay: '100ms' }}
        role="toolbar"
        aria-label="Project filters"
      >
        {projectFilters.map((filter) => {
          const isActive = filter === activeFilter;
          const filterIndex = projectFilters.indexOf(filter);

          return (
            <button
              key={filter}
              ref={(element) => {
                filterRefs.current[filterIndex] = element;
              }}
              type="button"
              onClick={() => setActiveFilter(filter)}
              onKeyDown={(event) => handleFilterKeyDown(event, filterIndex)}
              aria-pressed={isActive}
              className={`inline-flex min-h-10 items-center justify-center rounded-full px-4 text-[0.85rem] font-semibold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--app-bg)] ${
                isActive
                  ? "bg-linear-to-br from-[var(--button-primary-from)] to-[var(--button-primary-to)] text-[var(--button-primary-text)] shadow-[0_8px_20px_var(--button-primary-shadow)]"
                  : "border border-[var(--panel-border)] bg-[var(--project-panel-bg)] text-[var(--text-muted)] hover:bg-[var(--theme-toggle-hover-bg)] hover:text-[var(--text-strong)]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {featuredProject ? (
        <FeaturedProjectCard
          key={featuredProject.id}
          featuredProject={featuredProject}
          featuredMeta={featuredMeta}
          featuredFocus={featuredFocus}
          onOpenWorkflowPreview={() => setIsWorkflowModalOpen(true)}
        />
      ) : null}

      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {gridProjects.map((project, index) => (
          <GridProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpenSnapshotGallery={setActiveSnapshotProject}
            onOpenWorkflowPreview={() => setIsWorkflowModalOpen(true)}
          />
        ))}
      </div>

      <WorkflowPreviewModal
        open={isWorkflowModalOpen}
        onClose={() => setIsWorkflowModalOpen(false)}
      />

      {activeSnapshotProject?.snapshotImages?.length ? (
        <SnapshotGalleryModal
          key={activeSnapshotProject.id}
          project={activeSnapshotProject}
          onClose={() => setActiveSnapshotProject(null)}
        />
      ) : null}
    </section>
  );
}

export default memo(ProjectsSection);
