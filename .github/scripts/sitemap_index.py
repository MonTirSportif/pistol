"""Sitemap général (sitemap-index.xml) : réunit les sitemaps de tous les sites MonTirSportif.
Lancé chaque nuit par .github/workflows/sitemap-index.yml. Un site y entre tout seul s'il a un dépôt public,
un fichier CNAME en *.montirsportif.com et un sitemap.xml avec au moins une page. La date est celle du
dernier changement de son sitemap. En cas d'erreur sur un site, sa ligne actuelle est gardée."""
import base64, json, os, re, urllib.error, urllib.request

API = "https://api.github.com/"
FICHIER = "sitemap-index.xml"


def lire(chemin):
    r = urllib.request.Request(API + chemin, headers={"Accept": "application/vnd.github+json",
                                                      "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"]})
    with urllib.request.urlopen(r, timeout=60) as f:
        return json.load(f)


def fichier(depot, nom):
    """Contenu d'un fichier du dépôt, ou None s'il n'existe pas."""
    try:
        blob = lire(f"repos/{depot}/contents/{nom}")
        if not blob.get("content"):  # plus de 1 Mo : passer par le blob
            blob = lire(f"repos/{depot}/git/blobs/{blob['sha']}")
        return base64.b64decode(blob["content"]).decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


with open(FICHIER, encoding="utf-8") as f:
    lignes = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", f.read()))
avant = dict(lignes)
for d in lire("users/MonTirSportif/repos?per_page=100"):
    depot = d["full_name"]
    try:
        hote = (fichier(depot, "CNAME") or "").strip().lower()
        if not re.fullmatch(r"[a-z0-9-]+\.montirsportif\.com", hote):
            continue
        loc = f"https://{hote}/sitemap.xml"
        plan = fichier(depot, "sitemap.xml")
        if not plan or "<loc>" not in plan:
            lignes.pop(loc, None)
            continue
        lignes[loc] = lire(f"repos/{depot}/commits?path=sitemap.xml&per_page=1")[0]["commit"]["committer"]["date"][:10]
    except Exception as e:  # noqa: BLE001
        print(f"::warning::{depot} : {type(e).__name__} {e} ; ligne inchangée")
if len(lignes) < len(avant) - 2:
    raise SystemExit(f"Trop de sites en moins ({len(avant)} → {len(lignes)}) : fichier non modifié.")
ordre = [u for u in avant if u in lignes] + sorted(u for u in lignes if u not in avant)
with open(FICHIER, "w", encoding="utf-8") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "".join(f"  <sitemap><loc>{u}</loc><lastmod>{lignes[u]}</lastmod></sitemap>\n" for u in ordre) + "</sitemapindex>\n")
print(len(ordre), "sites ; ajoutés :", [u for u in ordre if u not in avant], "; retirés :", [u for u in avant if u not in lignes])
