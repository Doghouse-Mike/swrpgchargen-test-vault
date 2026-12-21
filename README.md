# Luck of the Droid: test vault

A copy of the [SWRPG GM Vault](https://github.com/Doghouse-Mike/SWRPG-GM-Vault) with the
[**Luck of the Droid**](https://github.com/Doghouse-Mike/luck-of-the-droid) character builder plugin installed and
enabled. It's for trying and testing the plugin.

## Getting started

1. Clone or download this repo and open the folder as a vault in Obsidian (1.13 or later).
2. When Obsidian asks, choose **Trust author and enable plugins**. The builder is the only community
   plugin.
3. Open a character in `Characters/Revenge crew/` and click **Edit in builder**.
4. To make your own character, click the ribbon icon (a user with a plus) or run *SWRPG: New character* from the command palette.

## What's included

- **The rules vault**: careers, specialisations, talents, species, equipment, Force powers and Lore,
  from the Star Wars RPG (FFG) wiki and Wookieepedia.
  - Specialisation notes carry `tree_links_*` properties: which talent boxes are joined.
  - Species notes carry `chargen_*` properties: free ranks and special rules.
- **The plugin** (`.obsidian/plugins/luck-of-the-droid`), with three OggDude datasets already imported. Each
  is a note in `SWRPG datasets/`, so it syncs to phones and tablets like any other note. They add Force
  power and signature ability trees, plus reSpec and homebrew content:
  - OggDude official data, from
    [Septaris/OggDudes-Custom-Dataset-SW](https://github.com/Septaris/OggDudes-Custom-Dataset-SW).
  - The [reSpecialized Project](https://www.swrpgcommunity.com/homebrew/respecialized-project).
  - [Fires of Resistance](https://forum.swrpgcommunity.com/t/fires-of-resistance/493).
  - Homebrew and reSpec stay hidden until you tick their switches in the builder header or settings.
- **Test characters**: the crew of the Revenge from *Our Flag Means Death*, plus Elliot (a droid slicer).
  - They are legal builds, from fresh starting characters to ~250 XP.
  - Between them they cover a second specialisation, Force power trees, droid free ranks, an extra-limbed
    species, attachments with mods, a Tinkerer tweak and custom items.
  - Each exports to OggDude XML (*Export OggDude XML*), which RPG Sessions can import.

## Notes

- **Exports**: on desktop they download. On mobile they're saved into `SWRPG exports/` in the vault;
  desktop can do the same via a setting.
- **Editing the sheet**: the generated sheet sits between the **Edit in builder** bar and the "end of
  generated sheet" divider. Edits there are replaced on the next save; the builder asks first.
- **Your own notes**: write anything that should stay below the divider.

Wiki text is CC BY-SA 3.0; see LICENSE. The datasets are the work of their authors and are included
only for testing. This is an unofficial fan project, not affiliated with Lucasfilm, Disney, Fantasy
Flight Games, Edge Studio, Fandom or Obsidian.

## Example NPCs

`Characters/NPCs/` holds 14 NPCs built with the plugin's NPC (adversary) mode: common enemies (sandtroopers,
a stormtrooper sergeant, pirates, a swoop ganger, a Hutt crime lord, B1 battle droids…), Darth Vader, Boba Fett,
Lando, and an original shopkeeper, Granny Tsoo. Open one and click **Edit in builder**, or use the ribbon icon's
**New NPC** options. To copy from the full Star Wars Adversaries database (swa.stoogoff.com), import its
`adversaries.json` with **Import character or NPCs**.

## Credits

- **Star Wars Adversaries** ([swa.stoogoff.com](https://swa.stoogoff.com),
  [source](https://github.com/stoogoff/sw-adversaries)) by Stoo Goff, nlx3647 and SkyJedi. The NPC import
  and export use its JSON format, and the example NPCs marked "based on Star Wars Adversaries" were copied from
  its database. The plugin doesn't ship that database: you import it yourself. The project has no licence, so
  its data stays its authors'.
- **Memory Cores and Motivators** by Matope ([SWRPG Community forum](https://forum.swrpgcommunity.com/t/memory-cores-and-motivators-a-book-for-droids/34)): the droid options in `Homebrew/Memory Cores and Motivators.md` in the test vault, used by the builder's droid option.
- **OggDude's Character Generator** and the community dataset by
  [Septaris](https://github.com/Septaris/OggDudes-Custom-Dataset-SW): talent tree connections, Force power and
  signature ability trees, and the character file format.
- **reSpecialized Project** and **Fires of Resistance** (community homebrew, via their OggDude datasets).
- **Star Wars RPG (FFG) wiki** on Fandom, the source of the rules vault.

If you find this useful, and can spare the cash:

<a href='https://ko-fi.com/Y8Y41LC22H' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>

I'll blow it on some combination of bike parts, nerd things, cameras, and music gear. Or food. [Food is good. ](https://www.youtube.com/watch?v=8bpTejGazqk). Alternatively, chuck some money at the poor buggers who's work I have shamelessly ripped off. 

- Star Wars is © Lucasfilm Ltd. The Star Wars Roleplaying Game is published by Fantasy Flight Games / Edge
  Studio. This is an unofficial fan tool, not affiliated with or endorsed by either.
