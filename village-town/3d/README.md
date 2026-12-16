# 3D kit models (Agrenor building kit)

Made by `tools/buildings/kit.py` in the code repo, along with `hero_house.py`, `mira_house.py` and `market.py`. Every model here uses the shared atlas in `agrenor-atlas-v1/`: the glTF image URIs are relative, so keep that folder next to the models.

- `building-<recipe>.glb.gz` + `.site.json`: assembled landmarks with collision, steps and door data.
  Recipes: market-a/b/c · house-hero-a/b · house-mira-a/b · forge-a/b · shop-a · bakery-a · healer-a.
- `<group>-<prop>.glb` + `.site.json`: decoration props, each its own asset. Groups: hero, mira, market, kit.
- `building-villager-<1..8>.glb.gz` + `.site.json`: Fernvale villager houses made by `tools/buildings/villager.py` from `village-town/buildings/npc-house-<1..8>.webp` (house body only).
- Temple and fountain are still being reworked and are not here yet.
