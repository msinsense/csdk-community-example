import { useState, type FormEvent } from "react"
import { useSisenseConnection } from "../hooks/useSisenseConnection"
import { useHighContrast } from "../hooks/useHighContrast"
import { HighContrastButton } from "../components/HighContrastButton"
import { cn } from "../utils/tailwind.helper"

// Sisense brand palette
// Fusion Black: #131F29 | Seabyte: #94F5F0 | Aquabyte: #1DE4EB
// Cloud White: #FFFFFF  | Composite SD Gray: #F2F4F4

const SisenseLogo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="36"
    height="34"
    fill="none"
    viewBox="0 0 48 46"
    aria-hidden
  >
    <path
      fill="#94F5F0"
      d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
    />
  </svg>
)

const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg className="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      <path
        fillRule="evenodd"
        d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
        clipRule="evenodd"
      />
    </svg>
  ) : (
    <svg className="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l14.5 14.5a.75.75 0 1 0 1.06-1.06l-1.745-1.745a10.029 10.029 0 0 0 3.3-4.38 1.651 1.651 0 0 0 0-1.185A10.004 10.004 0 0 0 9.999 3a9.956 9.956 0 0 0-4.744 1.194L3.28 2.22ZM7.752 6.69l1.092 1.092a2.5 2.5 0 0 1 3.374 3.373l1.091 1.092a4 4 0 0 0-5.557-5.557Z"
        clipRule="evenodd"
      />
      <path d="M10.748 13.93l2.523 2.523a10.003 10.003 0 0 1-3.27.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 0 1 0-1.186A10.007 10.007 0 0 1 2.839 6.02L6.07 9.252a4 4 0 0 0 4.678 4.678Z" />
    </svg>
  )

interface StepProps {
  number: number
  highContrast: boolean
  children: React.ReactNode
}

const Step = ({ number, highContrast, children }: StepProps) => (
  <li className="flex gap-2.5">
    <span
      className={cn(
        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
        highContrast ? "border border-black bg-white text-black" : "bg-[#1DE4EB]/20 text-[#1DE4EB]",
      )}
    >
      {number}
    </span>
    <span>{children}</span>
  </li>
)

interface ConnectScreenProps {
  initialUrl?: string
  initialToken?: string
  initialDashboardId?: string
  onCancel?: () => void
  onConnected?: () => void
}

export function ConnectScreen({
  initialUrl = "",
  initialToken = "",
  initialDashboardId = "",
  onCancel,
  onConnected,
}: ConnectScreenProps) {
  const { connect } = useSisenseConnection()
  const { enabled: highContrastEnabled } = useHighContrast()
  const [url, setUrl] = useState(initialUrl)
  const [token, setToken] = useState(initialToken)
  const [dashboardId, setDashboardId] = useState(initialDashboardId)
  const [showToken, setShowToken] = useState(false)
  const [showTokenHelp, setShowTokenHelp] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const isEditing = Boolean(initialUrl)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)

    const trimmedUrl = url.trim().replace(/\/$/, "")
    const trimmedToken = token.trim()

    if (!trimmedUrl) {
      setError("Sisense URL is required.")
      return
    }
    if (!/^https?:\/\/.+/.test(trimmedUrl)) {
      setError("URL must start with http:// or https://")
      return
    }
    if (!trimmedToken) {
      setError("API token is required.")
      return
    }

    setIsConnecting(true)
    await new Promise((r) => setTimeout(r, 400))
    connect(trimmedUrl, trimmedToken, dashboardId || undefined)
    onConnected?.()
  }

  return (
    <div
      className={cn(
        "flex min-h-screen flex-col",
        highContrastEnabled ? "bg-white" : "bg-[#F2F4F4]",
      )}
    >
      {/* Header — Fusion Black brand strip */}
      <header
        className={cn(
          "flex items-center justify-between gap-3 px-6 py-5",
          highContrastEnabled ? "bg-black" : "bg-[#131F29]",
        )}
      >
        <div className="flex items-center gap-3">
          <SisenseLogo />
          <span className="text-lg font-semibold tracking-tight text-white">Sisense</span>
          <span
            className={cn(
              "ml-1 px-2 py-0.5 text-xs font-medium",
              highContrastEnabled
                ? "border border-white text-white"
                : "bg-[#1DE4EB]/15 text-[#94F5F0]",
            )}
          >
            Compose SDK Demo
          </span>
        </div>

        <HighContrastButton />
      </header>

      {/* Main */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Card */}
          <div
            className={cn(
              "overflow-hidden bg-white shadow-xl shadow-black/10",
              highContrastEnabled && "border border-black",
            )}
          >
            {/* Card header — Fusion Black with Seabyte accent */}
            <div className={cn("px-8 py-7", highContrastEnabled ? "bg-black" : "bg-[#131F29]")}>
              <h1 className="text-xl font-semibold text-white">
                {isEditing ? "Connection Settings" : "Connect to Sisense"}
              </h1>
              <p
                className={cn(
                  "mt-1 text-sm",
                  highContrastEnabled ? "text-white" : "text-[#94F5F0]/80",
                )}
              >
                {isEditing
                  ? "Update your instance URL, token, or dashboard ID."
                  : "Enter your instance URL and API token to explore the dashboard."}
              </p>
            </div>

            {/* Aquabyte rule */}
            <div className={cn("h-0.5", highContrastEnabled ? "bg-white" : "bg-[#1DE4EB]")} />

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 px-8 py-7">
              {/* URL field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="sisense-url"
                  className={cn(
                    "block text-sm font-medium",
                    highContrastEnabled ? "text-black" : "text-slate-700",
                  )}
                >
                  Sisense URL
                </label>
                <input
                  id="sisense-url"
                  type="url"
                  autoComplete="url"
                  placeholder="https://analytics.your-company.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className={cn(
                    "w-full border px-3.5 py-2.5 text-sm placeholder:text-slate-400",
                    "outline-none transition focus:border-transparent",
                    highContrastEnabled
                      ? "border-black text-black focus:ring-2 focus:ring-black"
                      : "border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#1DE4EB]",
                  )}
                />
                <p className={cn("text-xs", highContrastEnabled ? "text-black" : "text-slate-500")}>
                  The base URL you use to log in to your Sisense instance.
                </p>
              </div>

              {/* Token field */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sisense-token"
                    className={cn(
                      "block text-sm font-medium",
                      highContrastEnabled ? "text-black" : "text-slate-700",
                    )}
                  >
                    API Token
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowTokenHelp((v) => !v)}
                    className={cn(
                      "text-xs font-medium underline",
                      highContrastEnabled
                        ? "text-black decoration-black"
                        : "text-[#131F29] decoration-[#1DE4EB] hover:decoration-[#94F5F0]",
                    )}
                  >
                    {showTokenHelp ? "Hide instructions" : "How do I get one?"}
                  </button>
                </div>

                {showTokenHelp && (
                  <ol
                    className={cn(
                      "space-y-1.5 px-4 py-3 text-xs",
                      highContrastEnabled
                        ? "border border-black bg-white text-black"
                        : "bg-[#94F5F0]/10 text-slate-600",
                    )}
                  >
                    <Step number={1} highContrast={highContrastEnabled}>
                      Log in to your Sisense instance.
                    </Step>
                    <Step number={2} highContrast={highContrastEnabled}>
                      Click your avatar in the top-right corner, then select{" "}
                      <strong>Profile</strong>.
                    </Step>
                    <Step number={3} highContrast={highContrastEnabled}>
                      Scroll to the <strong>API Token</strong> section and click{" "}
                      <strong>Generate</strong> (or copy an existing token).
                    </Step>
                    <Step number={4} highContrast={highContrastEnabled}>
                      Paste the full JWT value in the field below.
                    </Step>
                  </ol>
                )}

                <div className="relative">
                  <input
                    id="sisense-token"
                    type={showToken ? "text" : "password"}
                    autoComplete="off"
                    placeholder="eyJhbGci..."
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    className={cn(
                      "w-full border px-3.5 py-2.5 pr-10 text-sm placeholder:text-slate-400",
                      "outline-none transition focus:border-transparent",
                      highContrastEnabled
                        ? "border-black text-black focus:ring-2 focus:ring-black"
                        : "border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#1DE4EB]",
                    )}
                  />
                  <button
                    type="button"
                    aria-label={showToken ? "Hide token" : "Show token"}
                    onClick={() => setShowToken((v) => !v)}
                    className={cn(
                      "absolute right-3 top-1/2 -translate-y-1/2",
                      highContrastEnabled
                        ? "text-black hover:text-black/70"
                        : "text-slate-400 hover:text-slate-600",
                    )}
                  >
                    <EyeIcon open={showToken} />
                  </button>
                </div>
                <p className={cn("text-xs", highContrastEnabled ? "text-black" : "text-slate-500")}>
                  Requires at least <strong>Viewer</strong> access on the <em>Sample ECommerce</em>{" "}
                  ElasticCube.
                </p>
              </div>

              {/* Dashboard ID — optional, enables Custom Widget tab */}
              <div
                className={cn(
                  "space-y-1.5 border-t pt-5",
                  highContrastEnabled ? "border-black" : "border-slate-100",
                )}
              >
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sisense-dashboard-id"
                    className={cn(
                      "block text-sm font-medium",
                      highContrastEnabled ? "text-black" : "text-slate-700",
                    )}
                  >
                    Dashboard ID
                  </label>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 text-[10px] font-medium",
                      highContrastEnabled
                        ? "border border-black text-black"
                        : "bg-[#F2F4F4] text-slate-400",
                    )}
                  >
                    optional
                  </span>
                </div>
                <input
                  id="sisense-dashboard-id"
                  type="text"
                  autoComplete="off"
                  placeholder="5f3c2e1d4b0a9f8e7d6c5b4a"
                  value={dashboardId}
                  onChange={(e) => setDashboardId(e.target.value)}
                  className={cn(
                    "w-full border px-3.5 py-2.5 font-mono text-sm placeholder:font-sans placeholder:text-slate-400",
                    "outline-none transition focus:border-transparent",
                    highContrastEnabled
                      ? "border-black text-black focus:ring-2 focus:ring-black"
                      : "border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#1DE4EB]",
                  )}
                />
                <div
                  className={cn(
                    "px-3.5 py-3 text-xs",
                    highContrastEnabled
                      ? "border border-black bg-white text-black"
                      : "bg-[#94F5F0]/10 text-slate-600",
                  )}
                >
                  <p
                    className={cn(
                      "font-medium",
                      highContrastEnabled ? "text-black" : "text-[#131F29]",
                    )}
                  >
                    Enables the Custom Widget tab
                  </p>
                  <p className="mt-1">
                    The dashboard must contain a{" "}
                    <strong className={highContrastEnabled ? "text-black" : "text-[#131F29]"}>
                      Histogram
                    </strong>{" "}
                    widget. The Custom Widget tab will replace it with the{" "}
                    <strong className={highContrastEnabled ? "text-black" : "text-[#131F29]"}>
                      Top Performers
                    </strong>{" "}
                    component built with Compose SDK.
                  </p>
                  <p className="mt-2">
                    To find the dashboard OID: open the dashboard in Sisense, then copy the ID from
                    the URL —{" "}
                    <span
                      className={cn(
                        "font-mono",
                        highContrastEnabled ? "text-black" : "text-slate-500",
                      )}
                    >
                      /app/main#/dashboards/
                    </span>
                    <strong
                      className={cn(
                        "font-mono",
                        highContrastEnabled ? "text-black" : "text-[#131F29]",
                      )}
                    >
                      &lt;dashboard-id&gt;
                    </strong>
                  </p>
                </div>
              </div>

              {/* Error */}
              {error && (
                <p
                  role="alert"
                  className={cn(
                    "px-3.5 py-2.5 text-sm",
                    highContrastEnabled
                      ? "border border-red-900 bg-white text-red-900"
                      : "bg-red-50 text-red-700",
                  )}
                >
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className={cn("flex gap-3", isEditing ? "flex-row-reverse" : "flex-col")}>
                <button
                  type="submit"
                  disabled={isConnecting}
                  className={cn(
                    "flex-1 px-4 py-2.5 text-sm font-semibold transition",
                    "focus:outline-none focus:ring-2 focus:ring-offset-2",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                    highContrastEnabled
                      ? "bg-black text-white hover:bg-black/85 focus:ring-black"
                      : "bg-[#1DE4EB] text-[#131F29] hover:bg-[#94F5F0] focus:ring-[#1DE4EB]",
                  )}
                >
                  {isConnecting ? "Saving…" : isEditing ? "Save" : "Connect"}
                </button>

                {isEditing && onCancel && (
                  <button
                    type="button"
                    onClick={onCancel}
                    className={cn(
                      "flex-1 border px-4 py-2.5 text-sm font-medium transition",
                      highContrastEnabled
                        ? "border-black text-black hover:bg-black hover:text-white"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50",
                    )}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Data model note */}
          <div
            className={cn(
              "mt-5 border bg-white px-5 py-4 text-xs",
              highContrastEnabled
                ? "border-black text-black"
                : "border-[#1DE4EB]/40 text-slate-500",
            )}
          >
            <p className={cn("font-medium", highContrastEnabled ? "text-black" : "text-[#131F29]")}>
              Required: SampleEcommerce ElasticCube
            </p>
            <p className="mt-1">
              This demo queries the <em>Sample ECommerce</em> data source that ships with every
              Sisense installation. Confirm it is live under{" "}
              <strong className={highContrastEnabled ? "text-black" : "text-[#131F29]"}>
                Admin → Data
              </strong>{" "}
              before connecting.
            </p>
          </div>
        </div>
      </main>

      {/* Footer — community disclaimer */}
      <footer
        className={cn(
          "border-t px-6 py-4 text-center text-xs",
          highContrastEnabled ? "border-black text-black" : "border-slate-200 text-slate-400",
        )}
      >
        This is a{" "}
        <strong className={highContrastEnabled ? "text-black" : "text-slate-500"}>
          community project
        </strong>
        , not an official Sisense product. It is not supported by Sisense. Use at your own
        discretion.
      </footer>
    </div>
  )
}
