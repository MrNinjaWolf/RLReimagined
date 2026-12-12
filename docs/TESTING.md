# How to test Ashen Wilds on your PC

You'll do this every time there's a new test build. It takes about 5 minutes (longer the first time, while mods download).

## 1. Get the test build

Each test build is a `.zip` file named like `AshenWilds-0.0.1.zip`. Claude will send it to you, or you can build it yourself (see the bottom of this page). **Don't unzip it.** The CurseForge app wants the zip as-is.

## 2. Import it into the CurseForge app

1. Open the **CurseForge** app and click **Minecraft**.
2. At the top right, click **Create Custom Profile**.
3. In the window that opens, click **Import** (a small link near the top, not the big "Create" button).
4. Choose the `AshenWilds-x.x.x.zip` file.
5. Wait while it downloads Minecraft, NeoForge, and every mod. You'll see a progress bar on the new **Ashen Wilds** profile.

## 3. Give it enough memory

Big modpacks need more memory (RAM) than normal Minecraft.

1. In the CurseForge app, click the **⚙ gear icon** (bottom left) → **Minecraft** → **Java Settings**.
2. Set **Allocated Memory** to about **8 GB** (8192 MB) if your PC has 16 GB or more. Use 6 GB if your PC only has 8–12 GB.

*(This is plenty for now. We'll re-check it as the pack grows.)*

## 4. Play and check

1. Click **Play** on the Ashen Wilds profile. The Minecraft launcher opens. Click **Play** there too.
2. The first launch is slow (a few minutes is normal).
3. Things to check and report back:
   - Did it reach the **main menu**? If not, what happened?
   - Can you create a **new single-player world** and walk around?
   - Roughly what **FPS** do you get? (Press **F3** and look at the top-left number.)

## 5. If something breaks

Send Claude these files from the profile folder (in CurseForge, right-click the profile → **Open Folder**):
- `logs/latest.log`: the log of what happened
- anything in the `crash-reports/` folder, if it exists

---

## (Advanced) Building the zip yourself

You don't need to do this; Claude handles it. It's here for reference:

```bash
cd pack
```

```bash
packwiz curseforge export -o ../build/AshenWilds-0.0.1.zip
```
