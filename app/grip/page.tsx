"use client";

import { useState } from "react";
import SiteHeader from "@components/site-header";

type CodeBlockProps = {
  code: string;
  language?: string;
};

type FeatureCardProps = {
  label: string;
  title: string;
  description: string;
};

const FLOW_STEPS = [
  {
    step: "01",
    title: "Start grip-edge",
    description:
      "Deploy the edge control-plane via Docker, systemd, or native binary. This handles routing and tunnel lifecycles.",
  },
  {
    step: "02",
    title: "Seed Authentication",
    description: "Configure your initial root token via the GRIP_SEED_TOKEN environment variable on the edge.",
  },
  {
    step: "03",
    title: "Login via CLI",
    description: "Run grip login to validate your token against GET /v1/tokens/validate and persist it locally.",
  },
  {
    step: "04",
    title: "Initiate Tunnel",
    description: "Run grip http <PORT>. The CLI creates the tunnel via POST /v1/tunnels.",
  },
  {
    step: "05",
    title: "Edge Routing",
    description:
      "The edge routes the wildcard hostname to its configured upstream. The current relay requires the edge to reach that upstream directly.",
  },
];

const CAPABILITIES: FeatureCardProps[] = [
  {
    label: "CLI",
    title: "Developer-First CLI",
    description:
      "Share localhost in seconds with login, http, tcp, status, and logout commands. Actionable diagnostics help developers move fast.",
  },
  {
    label: "API",
    title: "Deterministic Control API",
    description:
      "Stable JSON error envelopes (CONTROL_* codes). Strict idempotency enforcement on mutating endpoints ensures no zombie tunnels.",
  },
  {
    label: "OPS",
    title: "Reliability Guardrails",
    description:
      "Actor model architecture with mailbox capacity profiles, fairness limiters, saturation guardrails, and jittered reconnect backoffs.",
  },
  {
    label: "OBS",
    title: "Debug-Friendly Observability",
    description:
      "Export Prometheus metrics, trace latency decomposition, and monitor live tunnel status with the built-in ratatui dashboard.",
  },
  {
    label: "SEC",
    title: "Security Foundation",
    description:
      "Heavily tested domain modules for RBAC templates, scoped token governance, workspace hierarchy, and endpoint collision policies.",
  },
  {
    label: "DEP",
    title: "Deployment Flexibility",
    description:
      "Run easily in Docker for dev loops, or map to systemd and Caddy for production-grade reverse proxying and TLS termination.",
  },
];

function CodeBlock({ code, language = "bash" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-lg bg-gray-900 border border-gray-700 overflow-hidden shadow-lg">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800/80 border-b border-gray-700">
        <span className="text-xs font-mono text-gray-400">{language}</span>
        <button
          type="button"
          onClick={onCopy}
          className="text-xs font-medium text-gray-400 hover:text-white transition-colors"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-gray-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FeatureCard({ label, title, description }: FeatureCardProps) {
  return (
    <article className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-200 transition-all group">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xs font-bold tracking-wider text-blue-700 mb-6 group-hover:scale-110 transition-transform">
        {label}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </article>
  );
}

export default function GripPage() {
  return (
    <>
      <div className="bg-stone-50 text-gray-800 font-sans leading-relaxed selection:bg-blue-100 selection:text-blue-900">
        <SiteHeader />

        <section className="relative overflow-hidden pt-16 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl animate-rise-up">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-6 border border-blue-100">
                  Open Alpha
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.1]">
                  The Open-Source{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    Local Sharing Proxy.
                  </span>
                </h1>

                <p className="text-xl text-gray-600 mb-10">
                  Grip is an open-source, self-hosted tunneling system in active alpha. Install the Rust CLI, run a
                  local edge, and inspect the control API and tunnel flow.
                </p>

                <a
                  href="https://github.com/rpc-ag/grip"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  View Source Code
                </a>
                <a
                  href="#install"
                  className="inline-flex items-center ml-3 border border-gray-300 hover:border-blue-400 text-gray-800 px-6 py-3 rounded-md font-semibold transition-all"
                >
                  Install Grip
                </a>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden animate-rise-up-delayed">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                  <div className="w-3 h-3 rounded-full bg-red-300" />
                  <div className="w-3 h-3 rounded-full bg-yellow-300" />
                  <div className="w-3 h-3 rounded-full bg-green-300" />
                  <span className="ml-2 text-xs font-mono text-gray-500">operator@rpc-edge:~</span>
                </div>
                <div className="p-6 font-mono text-sm space-y-4">
                  <div>
                    <span className="text-blue-600">❯</span> <span className="text-gray-900">grip login --token &lt;ACCESS_TOKEN&gt;</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Hosted edge access requires an issued token.</span>
                  </div>
                  <div>
                    <span className="text-blue-600">❯</span> <span className="text-gray-900">grip http 8080</span>
                    <div className="mt-3 p-4 bg-gray-50 rounded border border-gray-200 text-gray-700">
                      <div className="flex justify-between mb-2 pb-2 border-b border-gray-200">
                        <span className="text-blue-700 font-bold">Grip Tunnel Active</span>
                        <span className="text-gray-500">Ctrl+C to quit</span>
                      </div>
                      <div className="grid grid-cols-[100px_1fr] gap-2 mt-2">
                        <span className="text-gray-500">Session:</span> <span>online</span>
                        <span className="text-gray-500">Forwarding:</span>{" "}
                        <span className="text-blue-600">https://&lt;tunnel-id&gt;.example.test/ -&gt; localhost:8080</span>
                        <span className="text-gray-500">Connections:</span> <span>0 active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none opacity-40">
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
            <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          </div>
        </section>

        <section id="install" className="py-20 bg-white border-y border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-3">Get started</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Install the Grip CLI</h2>
              <p className="text-gray-600 text-lg">
                Download a prebuilt CLI for macOS or Linux, or install the Windows build from PowerShell. No Rust toolchain is required.
              </p>
            </div>
            <div className="space-y-5">
              <CodeBlock
                language="macOS or Linux"
                code="curl -fsSL https://raw.githubusercontent.com/rpc-ag/grip/main/scripts/install.sh | sh"
              />
              <CodeBlock
                language="Windows PowerShell"
                code="irm https://raw.githubusercontent.com/rpc-ag/grip/main/scripts/install.ps1 | iex"
              />
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Prefer building from source? Install Rust and Cargo with <a className="text-blue-700 underline" href="https://rustup.rs/">rustup</a>,
              then run <code>cargo install --git https://github.com/rpc-ag/grip grip --bin grip --locked</code>.
            </p>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-2">Run a local quickstart</h3>
                <p className="text-gray-600 mb-4">
                  Start a development edge with Docker Compose and follow the local routing check.
                </p>
                <a
                  className="text-blue-700 underline font-semibold"
                  href="https://github.com/rpc-ag/grip/blob/main/docs/quickstart-one-minute.md"
                >
                  Open the quickstart
                </a>
              </div>
              <div className="rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-2">Self-host the edge</h3>
                <p className="text-gray-600 mb-4">
                  Configure a server, wildcard DNS, and TLS. Hosted edge credentials are issued separately.
                </p>
                <a
                  className="text-blue-700 underline font-semibold"
                  href="https://github.com/rpc-ag/grip/blob/main/docs/production-deployment-guide.md"
                >
                  Open the deployment guide
                </a>
              </div>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Alpha limitation: the edge must be able to reach the client relay directly. The current relay path does
              not support arbitrary clients behind NAT, so hosted `grip http` forwarding is not ready for general use.
            </p>
          </div>
        </section>

        <section id="how-it-works" className="py-24 bg-white border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">End-to-End Determinism</h2>
              <p className="text-gray-600 text-lg">
                Grip keeps local sharing simple for developers while separating CLI and edge for predictable behavior
                and transparent routing.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8">
                {FLOW_STEPS.map((item, index) => (
                  <div key={item.step} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-blue-600 font-mono text-sm font-semibold group-hover:border-blue-500 group-hover:bg-blue-50 transition-colors">
                        {item.step}
                      </div>
                      {index < FLOW_STEPS.length - 1 ? (
                        <div className="w-px h-full bg-gray-200 my-2 group-hover:bg-blue-200 transition-colors" />
                      ) : null}
                    </div>
                    <div className="pb-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:sticky lg:top-24 space-y-6">
                <CodeBlock
                  language="bash (Server)"
                  code={`# Start a local edge from the source checkout
$ cp .env.sample .env
$ docker compose up --build -d`}
                />
                <CodeBlock
                  language="bash (Local CLI)"
                  code={`# Development token from .env.sample
$ grip login --token dev-token

# Start the CLI relay for a local service
$ grip http 3000`}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Built for Fast Local Proxying</h2>
              <p className="text-gray-600 text-lg">
                Optimized for quick local sharing during development, with reliability and observability primitives for
                teams that self-host.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {CAPABILITIES.map((capability) => (
                <FeatureCard
                  key={capability.title}
                  label={capability.label}
                  title={capability.title}
                  description={capability.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-orange-200 bg-orange-50 rounded-2xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-orange-100 border border-orange-200 text-orange-600 text-sm font-bold flex items-center justify-center">
                  !
                </span>
                <h2 className="text-2xl font-bold text-gray-900">Alpha limitations</h2>
              </div>
              <p className="text-gray-600 mb-6 max-w-2xl leading-relaxed">
                Grip is in alpha. These are the main implementation limits to know before testing:
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3 text-gray-700 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    ✓
                  </span>
                  <span>Control-plane tunnel state is currently in-memory. Restarting grip-edge clears active tunnels.</span>
                </li>
                <li className="flex gap-3 text-gray-700 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    ✓
                  </span>
                  <span>The shared wildcard endpoint flow is the primary routing path today.</span>
                </li>
                <li className="flex gap-3 text-gray-700 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    !
                  </span>
                  <span>
                    The current edge forwards to a fixed reachable host and port. It cannot yet reach arbitrary client
                    relays behind NAT.
                  </span>
                </li>
                <li className="flex gap-3 text-gray-700 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    !
                  </span>
                  <span>
                    gRPC uses HTTP/2 and is supported when the upstream accepts h2c. Cloudflare proxying also requires
                    the zone&apos;s gRPC setting to be enabled.
                  </span>
                </li>
                <li className="flex gap-3 text-gray-700 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    ✓
                  </span>
                  <span>
                    While TCP tunnel lifecycles exist in the API, the current edge forwarding implementation is
                    optimized purely for HTTP proxying.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="bg-white border-t border-gray-200 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Install and explore the Grip alpha</h2>
            <div className="flex justify-center mb-12">
              <a
                href="https://github.com/rpc-ag/grip"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Explore the Source Code
              </a>
            </div>
            <div className="pt-8 border-t border-gray-200 text-sm text-gray-500">
              <span className="font-mono bg-gray-100 border border-gray-200 px-2 py-1 rounded mr-2">rpc.ag</span>
              <span>© 2026. Open Source under MIT.</span>
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        .animate-rise-up {
          animation: riseUp 0.55s ease-out;
        }

        .animate-rise-up-delayed {
          animation: riseUp 0.72s ease-out;
        }

        .animate-blob {
          animation: blob 10s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        @keyframes riseUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
      `}</style>
    </>
  );
}
