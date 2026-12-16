# 3D kit models (Agrenor building kit)

Made by `tools/buildings/kit.py` in the code repo, along with `hero_house.py`, `mira_house.py` and `market.py`. Every model here uses the shared atlas in `agrenor-atlas-v1/`: the glTF image URIs are relative, so keep that folder next to the models.

- `building-<recipe>.glb.gz` + `.site.json`: assembled landmarks with collision, steps and door data.
  Recipes: market-a/b/c · house-hero-a/b · house-mira-a/b · forge-a/b · shop-a · bakery-a · healer-a.
- `<group>-<prop>.glb` + `.site.json`: decoration props, each its own asset. Groups: hero, mira, market, kit.
- `building-villager-<1..8>.glb.gz` + `.site.json`: Fernvale villager houses made by `tools/buildings/villager.py` from `village-town/buildings/npc-house-<1..8>.webp` (house body only).
- `building-temple-a` and `building-fountain-a`: unique landmarks from `tools/buildings/landmarks.py` (temple approved; the fountain statue is still being reworked). The fountain has no door: its basin blocks the middle.
- Kit props now include the signature yard props (anvil, quench barrel, coal pile, ore cart, braziers, statue, offering table, flour sacks, display / bread tables, herb pots, street lamp, flower bed) and the standing signs `kit-sign-<type>`.
- `street-<prop>.glb` + `.site.json`: common street goods from `village-town/decor/*.webp` made by `tools/buildings/street.py` (well, notice-board, signpost, woodpile, cart, hay-bales, rain-barrel, wheelbarrow), on the shared atlas.
- `tree-<species>.glb` + `.site.json`: realistic trees from `village-town/nature/*.webp` made by `tools/buildings/trees.py`. They use `agrenor-foliage-v1/foliage.png` (leaf cards with alpha + bark strips, made by `foliage_atlas.py`): keep that folder next to them. site.json has trunk blockers and the canopy height.
- Where each model belongs (realm, biome, town size, season, which building it dresses): `js/asset-catalog-3d.js` in the code repo.
- Batch 2 (16 Dec 2026): `street-lamp-post`, `street-bench`, `street-market-stall-red/blue`, `street-town-gate-stone/timber` (the opening between the gate towers/pillars is walkable) and kit recipes for the other Talchor towns from `village-town/buildings/towns/*.webp`: `building-deepcairn-inn`, `building-deepcairn-hall`, `building-deepcairn-miner`, `building-northgate-hall`, `building-northgate-depot` (snow-dusted tiles / slate, grey stone).
