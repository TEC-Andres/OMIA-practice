// Lets scripts import server modules outside Next: "server-only" throws unless bundled for the server.
import { registerHooks } from "node:module";
registerHooks({
  resolve: (spec, ctx, next) =>
    spec === "server-only" ? { url: "data:text/javascript,", shortCircuit: true } : next(spec, ctx),
});
