"""IndexNow : signale chaque nuit à Bing (et aux moteurs partenaires) les pages modifiées des sites MonTirSportif.
Lancé par .github/workflows/indexnow.yml. Réglages et dernier passage : .github/indexnow.json
(par site : dépôt, clé publique, dernier commit signalé). La clé doit être en ligne : https://<site>/<clé>.txt.
Une page est signalée si elle est dans sitemap.xml et si son titre, sa description ou son texte a changé
(pas pour un simple changement d'en-tête ou de style), ou si elle a été supprimée. En cas d'erreur sur un site,
son dernier passage est gardé : ses pages repartent la nuit suivante.
Ajouter un site : une ligne dans indexnow.json et son fichier de clé à la racine de son dépôt.
Essai sans envoi : python3 .github/scripts/indexnow.py --essai"""
import html, json, re, subprocess, sys, tempfile, urllib.error, urllib.request

REGLAGES = ".github/indexnow.json"
SERVICE = "https://api.indexnow.org/indexnow"
ESSAI = "--essai" in sys.argv
LANGUES = re.compile(r"^(en|de|es|it|pt)/")


def git(dossier, *args):
    return subprocess.run(["git", "-C", dossier, *args], check=True, capture_output=True, timeout=300).stdout.decode("utf-8", "replace")


def contenu(page):
    """Titre, description et texte principal, sans mise en forme."""
    tete = "".join(re.findall(r"<title>.*?</title>|<meta name=\"description\"[^>]*>", page, re.S))
    corps = re.search(r"<main.*</main>", page, re.S) or re.search(r"<body.*</body>", page, re.S)
    corps = re.sub(r"<(script|style)\b.*?</\1>|<[^>]+>", " ", corps[0] if corps else page, flags=re.S)
    return " ".join(html.unescape(tete + corps).split())


def fichier(chemin):
    """Chemin d'une adresse du site -> fichier du dépôt."""
    if not chemin or chemin.endswith("/"):
        return chemin + "index.html"
    return chemin


def pages_a_signaler(hote, site, dossier):
    git(".", "clone", "-q", "--filter=blob:none", "--no-checkout", f"https://github.com/{site['depot']}.git", dossier)
    tete = git(dossier, "rev-parse", "HEAD").strip()
    if tete == site["commit"]:
        return tete, []
    plan = {fichier(u.split(hote + "/", 1)[1]): u
            for u in map(html.unescape, re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", git(dossier, "show", "HEAD:sitemap.xml")))
            if u.startswith(f"https://{hote}/")}
    urls = []
    for ligne in git(dossier, "-c", "core.quotePath=false", "diff", "--no-renames", "--name-status", site["commit"], tete).splitlines():
        etat, nom = ligne.split("\t", 1)
        if etat == "D" and nom.endswith(".html") and not LANGUES.match(nom):
            urls.append(f"https://{hote}/" + re.sub(r"(^|/)index\.html$", r"\1", nom))
        elif etat != "D" and nom in plan:
            page = git(dossier, "show", f"{tete}:{nom}")
            if re.search(r'<meta name="robots"[^>]*noindex', page):
                continue
            if etat == "A" or contenu(git(dossier, "show", f"{site['commit']}:{nom}")) != contenu(page):
                urls.append(plan[nom])
    return tete, urls


def envoyer(hote, cle, urls):
    entetes = {"User-Agent": "MonTirSportif-IndexNow/1.0"}
    adresse = f"https://{hote}/{cle}.txt"
    with urllib.request.urlopen(urllib.request.Request(adresse, headers=entetes), timeout=60) as r:
        if r.read().decode().strip() != cle:
            raise RuntimeError("fichier de clé incorrect")
    donnees = json.dumps({"host": hote, "key": cle, "keyLocation": adresse, "urlList": urls}).encode()
    demande = urllib.request.Request(SERVICE, data=donnees, headers={**entetes, "Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(demande, timeout=60) as r:
        return r.status


with open(REGLAGES, encoding="utf-8") as f:
    sites = json.load(f)
erreurs = 0
for hote, site in sites.items():
    try:
        with tempfile.TemporaryDirectory() as dossier:
            tete, urls = pages_a_signaler(hote, site, dossier)
        if ESSAI:
            print(f"{hote} : {len(urls)} page(s) à signaler", *urls, sep="\n   ")
            continue
        code = envoyer(hote, site["cle"], urls) if urls else "rien à signaler"
        print(f"{hote} : {len(urls)} page(s), réponse {code}", *urls, sep="\n   ")
        site["commit"] = tete
    except Exception as e:  # noqa: BLE001
        erreurs += 1
        detail = e.read().decode("utf-8", "replace")[:300] if isinstance(e, urllib.error.HTTPError) else getattr(e, "stderr", b"")
        print(f"::warning::{hote} : {type(e).__name__} {e} {detail} ; nouvel essai la nuit prochaine")
with open("sitemap-index.xml", encoding="utf-8") as f:
    for hote in re.findall(r"<loc>https://([^/]+)/", f.read()):
        if hote not in sites:
            print(f"::warning::{hote} n'est pas encore dans {REGLAGES}")
if not ESSAI:
    with open(REGLAGES, "w", encoding="utf-8") as f:
        json.dump(sites, f, ensure_ascii=False, indent=1)
        f.write("\n")
if erreurs == len(sites):
    raise SystemExit("Aucun site n'a pu être traité.")
