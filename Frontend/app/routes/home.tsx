import type { Route } from "./+types/home";
import { Navbar, Hero, Card, Footer } from "../components";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Collab Platform — Shared Document Workspace" },
    {
      name: "description",
      content:
        "Keep project briefs and decisions in one workspace, then turn your notes into an AI-drafted roadmap your team can edit.",
    },
  ];
}

const STEPS = [
  {
    eyebrow: "01",
    title: "Create a workspace",
    description: "Invite teammates and choose who can edit or view.",
    action: { label: "Open workspace", href: "#workspaces" },
  },
  {
    eyebrow: "02",
    title: "Draft a project brief",
    description:
      "Capture goals and decisions. Save snapshots as the brief changes.",
    action: { label: "View brief", href: "#brief" },
  },
  {
    eyebrow: "03",
    title: "Generate a roadmap",
    description:
      "Start from a brief or a description, then edit phases, milestones, and tasks.",
    action: { label: "Try AI roadmap", href: "#roadmaps" },
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar />

      <main className="flex-1">
        <Hero
          eyebrow="SHARED DOCUMENT WORKSPACE"
          headline="Write together. Plan what's next."
          subheadline="Keep project briefs and decisions in one workspace, then turn your notes into an AI-drafted roadmap your team can edit."
          ctaLabel="Create a free account"
          ctaHref="#signup"
          secondaryCtaLabel="See how it works"
          previewSlot={
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <span className="text-sm font-semibold text-neutral-900">
                  Launch workspace
                </span>
                <span className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
                  EXAMPLE WORKSPACE
                </span>
              </div>

              <div className="rounded border border-neutral-200 bg-white p-3.5">
                <p className="text-sm font-medium text-neutral-900">
                  Customer portal brief
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Goal: Help customers find answers and track their requests.
                </p>
              </div>

              <div className="rounded border border-neutral-200 bg-white p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-neutral-900">
                    Customer portal launch · 10 weeks
                  </p>
                </div>
                <div className="space-y-1.5 text-xs text-neutral-600">
                  <div className="flex justify-between">
                    <span>Discover &amp; scope</span>
                    <span className="text-neutral-400">Weeks 1–2</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Build &amp; validate</span>
                    <span className="text-neutral-400">Weeks 3–7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pilot &amp; launch</span>
                    <span className="text-neutral-400">Weeks 8–10</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <section
          id="how-it-works"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
        >
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">
                From brief to roadmap
              </h2>
              <p className="text-sm text-neutral-500">
                Three steps, one workspace.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((step) => (
              <Card
                key={step.eyebrow}
                eyebrow={step.eyebrow}
                title={step.title}
                description={step.description}
                action={step.action}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
