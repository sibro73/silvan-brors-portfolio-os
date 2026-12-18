/**
 * Terminal-Logik als reine Funktion, für Desktop (apps/terminal) und Handy (mobile/apps/Terminal).
 * Welche Namen `open <name>` kennt, gibt jede Ansicht selbst mit (`aliases`).
 */
import { profile, type Status, status } from '../data';

export const HISTORY_LIMIT = 20;
export const OUTPUT_LIMIT = 40;

/** `command`: Zeile mit Prompt und Befehl. `accent`: hervorgehobene Ausgabe. Ausgabe sonst `default`/`muted`. */
export type Tone = 'default' | 'command' | 'accent' | 'red' | 'muted';

export interface Line {
  text: string;
  tone: Tone;
}

export type Effect<Id extends string = string> =
  { type: 'open'; id: Id } | { type: 'clear' } | { type: 'exit' };

export interface CommandResult<Id extends string = string> {
  lines: Line[];
  effect?: Effect<Id>;
}

/** Was ein Befehl ausser den Argumenten wissen darf. */
export interface CommandContext<Id extends string = string> {
  status: Status;
  /** true: Backend nicht erreichbar, Status kommt aus `data/`. */
  offline: boolean;
  /** Namen für `open <name>` → App der jeweiligen Ansicht. */
  aliases: Record<string, Id>;
}

export const DEFAULT_CONTEXT: CommandContext = { status, offline: true, aliases: {} };

interface Command {
  run: (args: string[], ctx: CommandContext) => CommandResult;
}

const out = (text: string, tone: Tone = 'default'): Line => ({ text, tone });
const print = (...lines: Line[]): CommandResult => ({ lines });

/** Zahlenfelder ohne Anführungszeichen, damit `[live]` wie ein Wert aussieht. */
export function formatStatus(s: Status): Line[] {
  const num = (v: string | number) => String(v);
  return [
    out(`{ "wishlists": ${num(s.wishlists)}, "clipsHeute": ${num(s.clipsHeute)},`, 'accent'),
    out(
      `  "ipaFragen": ${num(s.ipaFragen)}, "letzterBericht": ${JSON.stringify(s.letzterBericht)} }`,
      'accent',
    ),
  ];
}

const projekte = (): CommandResult =>
  print(
    out('rigged-to-riches   spiel, unity, steam'),
    out('outski             skispiel im browser, hier spielbar'),
    out('mega-mart-idle     supermarkt-idle-spiel, pixel-art, hier spielbar'),
    out('ipa                rag-lernassistent'),
    out('brorsdigital       digitale stempelkarte, schnelle websites'),
    out('wetter             bma-wetterstation'),
    out('→ open <name> zum öffnen', 'muted'),
  );

/** Befehlstabelle. Neuer Befehl = neuer Eintrag hier. */
export const COMMANDS: Record<string, Command> = {
  help: {
    run: () =>
      print(
        out('Befehle:', 'accent'),
        out('  whoami          wer ich bin'),
        out('  skills          womit ich arbeite (--top: kurz)'),
        out('  motto           warum ich automatisiere'),
        out('  ls              Dateien auf dem Schreibtisch'),
        out('  projekte        alle Projekte'),
        out('  open <name>     App öffnen, z. B. open outski'),
        out('  curl /api/status  Live-Daten aus meinem Spring-Backend'),
        out('  clear           Terminal leeren'),
      ),
  },
  whoami: {
    run: () =>
      print(out('silvan brors'), out('applikationsentwickler efz @ ti&m, zürich', 'muted')),
  },
  skills: {
    run: (args) =>
      args[0] === '--top'
        ? print(out(profile.skillsTop))
        : print(...profile.skills.map((s) => out(`${s.area.padEnd(10)}${s.items}`))),
  },
  motto: {
    run: () => print(...profile.motto.map((m) => out(m, 'accent'))),
  },
  ls: {
    run: (args) =>
      args[0]?.toLowerCase().replace(/\/$/, '') === 'projekte'
        ? projekte()
        : print(out('Projekte/    Lebenslauf.pdf    Über mich.txt    Kontakt')),
  },
  projekte: { run: projekte },
  open: {
    run: (args, ctx) => {
      const name = args.join(' ').toLowerCase();
      const id = Object.hasOwn(ctx.aliases, name) ? ctx.aliases[name] : undefined;
      if (!id) {
        return print(out(`open: ${name || '<name>'}: nicht gefunden. Versuch «projekte».`, 'red'));
      }
      return { lines: [out(`öffne ${name} …`, 'muted')], effect: { type: 'open', id } };
    },
  },
  curl: {
    run: (_args, ctx) =>
      print(
        ...formatStatus(ctx.status),
        ...(ctx.offline ? [out('# Offline-Modus: gespeicherte Daten', 'muted')] : []),
      ),
  },
  sudo: {
    run: () => print(out('Netter Versuch.', 'red')),
  },
  clear: {
    run: () => ({ lines: [], effect: { type: 'clear' } }),
  },
  exit: {
    run: () => ({ lines: [], effect: { type: 'exit' } }),
  },
};

/** Echo einer eingegebenen Zeile: Prompt und Befehl in der Befehlsfarbe, getrennt von der Ausgabe. */
export function commandLine(prompt: string, raw: string): Line {
  return { text: `${prompt} ${raw.trim()}`, tone: 'command' };
}

/** Befehle, die beim Öffnen des Terminals schon «getippt» sind (Desktop und Handy). */
export const INTRO_COMMANDS = ['whoami', 'skills --top'];

/** Startinhalt des Terminals: jede Zeile aus INTRO_COMMANDS mit Prompt, darunter ihre Ausgabe. */
export function introLines(prompt: string): Line[] {
  return INTRO_COMMANDS.flatMap((cmd) => [
    commandLine(prompt, cmd),
    ...runCommand(cmd, DEFAULT_CONTEXT).lines,
  ]);
}

/** Führt eine Eingabezeile aus. Gibt nur die Ausgabe zurück (ohne Echo der Eingabe). */
export function runCommand<Id extends string = string>(
  input: string,
  ctx: CommandContext<Id> = DEFAULT_CONTEXT as CommandContext<Id>,
): CommandResult<Id> {
  const [name = '', ...args] = input.trim().split(/\s+/).filter(Boolean);
  if (!name) return { lines: [] };
  const command = Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : undefined;
  if (!command) {
    return {
      lines: [
        out(`zsh: command not found: ${name}`, 'red'),
        out('Tippe «help» für alle Befehle.', 'muted'),
      ],
    };
  }
  return command.run(args, ctx) as CommandResult<Id>;
}

export function pushHistory(history: string[], input: string): string[] {
  const cmd = input.trim();
  return cmd ? [...history, cmd].slice(-HISTORY_LIMIT) : history;
}

/**
 * Pfeil hoch/runter im Verlauf. `index === history.length` heisst «neue Zeile».
 * Gibt den neuen Index und den Text für das Eingabefeld zurück.
 */
export function stepHistory(
  history: string[],
  index: number,
  direction: 'up' | 'down',
): { index: number; value: string } | null {
  if (history.length === 0) return null;
  if (direction === 'up') {
    const next = Math.max(0, index - 1);
    return { index: next, value: history[next] };
  }
  const next = Math.min(history.length, index + 1);
  return { index: next, value: next === history.length ? '' : history[next] };
}
