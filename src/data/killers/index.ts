export * from './types';

export { ANIMATRONIC } from './animatronic';
export { ARTIST } from './artist';
export { BLIGHT } from './blight';
export { CANNIBAL } from './cannibal';
export { CLOWN } from './clown';
export { DEATHSLINGER } from './deathslinger';
export { DEMOGORGON } from './demogorgon';
export { DOCTOR } from './doctor';
export { DRACULA } from './dracula';
export { DREDGE } from './dredge';
export { EXECUTIONER } from './executioner';
export { FIRST } from './first';
export { GHOSTFACE } from './ghostface';
export { GHOUL } from './ghoul';
export { HAG } from './hag';
export { HILLBILLY } from './hillbilly';
export { HOUNDMASTER } from './houndmaster';
export { HUNTRESS } from './huntress';
export { JUDGMENT } from './judgment';
export { KNIGHT } from './knight';
export { KRASUE } from './krasue';
export { LEGION } from './legion';
export { LICH } from './lich';
export { MASTERMIND } from './mastermind';
export { NEMESIS } from './nemesis';
export { NIGHTMARE } from './nightmare';
export { NURSE } from './nurse';
export { ONI } from './oni';
export { ONRYO } from './onryo';
export { PIG } from './pig';
export { PLAGUE } from './plague';
export { SINGULARITY } from './singularity';
export { SKULL_MERCHANT } from './skullMerchant';
export { SLASHER } from './slasher';
export { SPIRIT } from './spirit';
export { TERRIFIER } from './terrifier';
export { TRAPPER } from './trapper';
export { TRICKSTER } from './trickster';
export { TWINS } from './twins';
export { UNKNOWN } from './unknown';
export { WRAITH } from './wraith';
export { XENOMORPH } from './xenomorph';

import type { Killer, KillerDatabase } from './types';

import { ANIMATRONIC } from './animatronic';
import { ARTIST } from './artist';
import { BLIGHT } from './blight';
import { CANNIBAL } from './cannibal';
import { CLOWN } from './clown';
import { DEATHSLINGER } from './deathslinger';
import { DEMOGORGON } from './demogorgon';
import { DOCTOR } from './doctor';
import { DRACULA } from './dracula';
import { DREDGE } from './dredge';
import { EXECUTIONER } from './executioner';
import { FIRST } from './first';
import { GHOSTFACE } from './ghostface';
import { GHOUL } from './ghoul';
import { HAG } from './hag';
import { HILLBILLY } from './hillbilly';
import { HOUNDMASTER } from './houndmaster';
import { HUNTRESS } from './huntress';
import { JUDGMENT } from './judgment';
import { KNIGHT } from './knight';
import { KRASUE } from './krasue';
import { LEGION } from './legion';
import { LICH } from './lich';
import { MASTERMIND } from './mastermind';
import { NEMESIS } from './nemesis';
import { NIGHTMARE } from './nightmare';
import { NURSE } from './nurse';
import { ONI } from './oni';
import { ONRYO } from './onryo';
import { PIG } from './pig';
import { PLAGUE } from './plague';
import { SINGULARITY } from './singularity';
import { SKULL_MERCHANT } from './skullMerchant';
import { SLASHER } from './slasher';
import { SPIRIT } from './spirit';
import { TERRIFIER } from './terrifier';
import { TRAPPER } from './trapper';
import { TRICKSTER } from './trickster';
import { TWINS } from './twins';
import { UNKNOWN } from './unknown';
import { WRAITH } from './wraith';
import { XENOMORPH } from './xenomorph';
import { KILLER_OFFERINGS } from './killerOfferings';

export { KILLER_OFFERINGS };

export const KILLERS: KillerDatabase = {
  "animatronic": ANIMATRONIC,
  "artist": ARTIST,
  "blight": BLIGHT,
  "cannibal": CANNIBAL,
  "clown": CLOWN,
  "deathslinger": DEATHSLINGER,
  "demogorgon": DEMOGORGON,
  "doctor": DOCTOR,
  "dracula": DRACULA,
  "dredge": DREDGE,
  "executioner": EXECUTIONER,
  "first": FIRST,
  "ghostface": GHOSTFACE,
  "ghoul": GHOUL,
  "hag": HAG,
  "hillbilly": HILLBILLY,
  "houndmaster": HOUNDMASTER,
  "huntress": HUNTRESS,
  "judgment": JUDGMENT,
  "knight": KNIGHT,
  "krasue": KRASUE,
  "legion": LEGION,
  "lich": LICH,
  "mastermind": MASTERMIND,
  "nemesis": NEMESIS,
  "nightmare": NIGHTMARE,
  "nurse": NURSE,
  "oni": ONI,
  "onryo": ONRYO,
  "pig": PIG,
  "plague": PLAGUE,
  "singularity": SINGULARITY,
  "skullMerchant": SKULL_MERCHANT,
  "slasher": SLASHER,
  "spirit": SPIRIT,
  "terrifier": TERRIFIER,
  "trapper": TRAPPER,
  "trickster": TRICKSTER,
  "twins": TWINS,
  "unknown": UNKNOWN,
  "wraith": WRAITH,
  "xenomorph": XENOMORPH,
};

export const KILLERS_BY_NAME: Record<string, Killer> = Object.fromEntries(
  Object.values(KILLERS).map(killer => [killer.name, killer]),
);

export function getKiller(name: string): Killer | undefined {
  const normalized = name.trim().toLowerCase();
  return KILLERS_BY_NAME[name] ?? Object.values(KILLERS).find(killer =>
    killer.name.toLowerCase() === normalized ||
    killer.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === normalized.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  );
}
