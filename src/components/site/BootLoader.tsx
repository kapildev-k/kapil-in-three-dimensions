/** Pure-CSS boot screen: plays once and hides itself, even before JS loads. */
export function BootLoader() {
  return (
    <div
      aria-hidden
      className="boot-loader pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="w-64">
        <div className="mb-4 flex items-center justify-between">
          <span className="label-mono text-foreground">Kapildev K</span>
          <span className="label-mono text-cyan">Sys.init</span>
        </div>
        <div className="h-px w-full overflow-hidden bg-border">
          <div className="boot-bar bg-accent-gradient h-full w-full" />
        </div>
        <p className="label-mono mt-4 text-muted-foreground">Connecting infrastructure…</p>
      </div>
    </div>
  );
}
