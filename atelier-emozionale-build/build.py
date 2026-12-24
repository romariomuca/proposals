"""Genera le pagine di atelier-emozionale/.
Bozza:    python3 build.py
Online:   python3 build.py --live https://www.amatelieremozionale.it
Con --live toglie noindex, scritta "proposta", recensioni vuote e voci "da confermare"."""
import json,os,re,sys
from html import escape as h
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.environ.get('OUT') or os.path.join(HERE,'../atelier-emozionale')
LIVE='--live' in sys.argv
BASE=sys.argv[sys.argv.index('--live')+1].rstrip('/') if LIVE else 'https://proposal-atelier-emozionale.vercel.app'
NOME='AM Atelier Emozionale'

PAGINE=[
dict(slug='box-regalo-personalizzate',nav='Box regalo',img='s-kit',cosa='Kit su misura',
 title='Box regalo personalizzate con nome | AM Atelier Emozionale',
 desc='Box regalo personalizzate con nome, nastro e biglietto: relax, beauty, bambini, teen o su misura. Raccontami per chi è e la compongo con te.',
 h1='Box regalo personalizzate',lead='Una box regalo personalizzata è una scatola pensata intorno a una persona sola: quello che c’è dentro, il nome sul nastro, il biglietto. La componiamo insieme, partendo da chi la apre.',
 corpo=[('Le quattro box da cui partire','<ul><li><b>Relax:</b> tazza con il nome, candela, tisana, biscotti e una playlist.</li><li><b>Beauty in SpaHome:</b> asciugamano e pochette con l’iniziale, spazzola, mascherina per gli occhi, olio da bagno.</li><li><b>Piccole Impronte d’Autore:</b> per i bambini, con sacca e borraccia con il nome, album da colorare, matite e dolcetti.</li><li><b>Teen Vibes:</b> pochette, asciugamano, custodia per gli auricolari, maschera viso e la sua playlist.</li></ul><p>Prodotti, colori e dettagli possono cambiare in base alla disponibilità e a quello che preferisci.</p>'),
 ('Oppure partiamo da zero','<p>Per chi viaggia, chi fa sport, chi vive in cucina. Se la persona ha una passione, la box può nascere da lì. E se hai già in mente un oggetto, anche uno che si trova in dispensa, lo usiamo come punto di partenza.</p>')],
 faq=[('Posso cambiare il contenuto di una box?','Sì. Le quattro box sono un punto di partenza: togliamo, aggiungiamo e cambiamo colori finché non è quella giusta.'),('Cosa si può personalizzare?','Il nome o l’iniziale sugli oggetti, il nastro, i colori e il biglietto.'),('Cosa ti devo dire per cominciare?','Per chi è, che occasione è, per quando ti serve e quanto vorresti spendere.')]),
dict(slug='incisione-laser',nav='Incisione laser',img='s-laser',cosa='Incisione laser',
 title='Incisione laser personalizzata su legno e oggetti | AM Atelier',
 desc='Incisione laser personalizzata su legno, vetro e tanti altri materiali: nomi, date, frasi e disegni per regali, targhette e ricordi. Scrivimi la tua idea.',
 h1='Incisione laser personalizzata',lead='L’incisione laser lascia un nome, una data o una frase direttamente nel materiale. Non è un adesivo e non è una stampa: il segno fa parte dell’oggetto.',
 corpo=[('Quando ha senso scegliere l’incisione','<p>Quando il regalo deve durare. Una targhetta per la porta della cameretta, un ricordo del matrimonio, un oggetto di legno con una frase che capite solo voi due.</p><p>Se invece vuoi tanti colori o una foto, di solito è meglio la <a href="/stampa-personalizzata/">stampa personalizzata</a>. Se non sai quale scegliere, dimmi che oggetto hai in mente e te lo dico io.</p>'),
 ('Cosa si può incidere','<ul><li>Nomi, iniziali e date</li><li>Frasi brevi e dediche</li><li>Piccoli disegni, simboli e decorazioni</li><li>Il lettering disegnato apposta per te</li></ul>')],
 faq=[('Su quali materiali si può incidere?','Legno, vetro e tanti altri. La resa cambia da un materiale all’altro, quindi mandami una foto dell’oggetto e ti dico cosa aspettarti.'),('Posso portarti un oggetto mio?','Scrivimi che oggetto è, di che materiale e quanto è grande: ti rispondo se si può fare.'),('Quanto può essere lunga la frase?','Dipende dallo spazio. In genere, più è corta più si legge bene.')]),
dict(slug='stampa-personalizzata',nav='Stampa personalizzata',img='s-stampa',cosa='Stampa personalizzata',
 title='Stampa personalizzata su tazze e tessuti | AM Atelier',
 desc='Stampa personalizzata su tazze, borracce, asciugamani, federe e body: nomi, glitter e lettering su misura. Un oggetto di tutti i giorni che diventa suo.',
 h1='Stampa personalizzata su tazze e tessuti',lead='Con la stampa personalizzata una tazza, una borraccia o una federa smettono di essere una qualunque. Ci metto il nome, un lettering o un piccolo disegno, nei colori che scegli tu.',
 corpo=[('Su cosa posso stampare','<ul><li><b>Per la casa:</b> tazze, asciugamani, federe</li><li><b>Per tutti i giorni:</b> borracce, pochette, sacche</li><li><b>Per lo sport:</b> body da ginnastica e abbigliamento con il nome</li></ul><p>Tra i <a href="/#lavori">lavori già fatti</a> trovi delle federe con lettering azzurro e un body rosa con il nome in glitter olografico.</p>'),
 ('Colori, glitter e finiture','<p>Il nome può essere semplice, metallizzato o glitterato. Per i regali delicati di solito funziona un tono su tono. Per una palestra piena di borse uguali, meglio un colore che si vede da lontano.</p>')],
 faq=[('Posso ordinare un pezzo solo?','Sì, lavoro su misura: anche un oggetto solo.'),('Posso scegliere il carattere?','Certo. Ti propongo qualche lettering adatto al nome e scegli quello che ti convince.'),('Meglio stampa o incisione?','La stampa per colori e tessuti, l’<a href="/incisione-laser/">incisione laser</a> per legno, vetro e segni che restano nel materiale.')]),
dict(slug='regali-battesimo-comunione-matrimonio',nav='Battesimi e matrimoni',img='s-eventi',cosa='',
 title='Regali per battesimo, comunione e matrimonio | AM Atelier',
 desc='Regali e dettagli personalizzati per battesimi, comunioni, matrimoni, diciottesimi e anniversari. Nomi, date e confezioni coordinate, fatte su misura.',
 h1='Regali per battesimi, comunioni e matrimoni',lead='Per battesimi, comunioni, matrimoni e diciottesimi preparo regali e dettagli personalizzati, con lo stesso lettering e gli stessi colori dal biglietto alla confezione.',
 corpo=[('Un’idea per ogni festa','<ul><li><b>Battesimo e nascita:</b> il nome su una box, su una copertina o su una targhetta di legno.</li><li><b>Comunione e cresima:</b> un ricordo con nome e data, e la confezione coordinata.</li><li><b>Matrimonio:</b> segnaposto, dettagli per i tavoli, un regalo per i testimoni.</li><li><b>Diciottesimo:</b> una box che parla dei suoi gusti e non dei tuoi.</li><li><b>Anniversario:</b> una data, una frase, un oggetto che resta in casa.</li></ul>'),
 ('Quando scrivermi','<p>Prima possibile, soprattutto se servono tanti pezzi con nomi diversi. Mandami la data, il numero di invitati e, se li hai, i colori della festa. Se la data è vicina scrivimi lo stesso: ti dico subito se ci sto dentro.</p>')],
 faq=[('Puoi mettere un nome diverso su ogni pezzo?','Sì. Mi mandi l’elenco dei nomi già controllato e li preparo uno per uno.'),('Possiamo coordinare tutto?','Sì: stesso lettering e stessi colori su biglietti, etichette e confezioni.'),('E se è solo un regalo, non tutta la festa?','Va benissimo. Una <a href="/box-regalo-personalizzate/">box regalo personalizzata</a> con il nome è un buon punto di partenza.')]),
dict(slug='calligrafia-lettering',nav='Calligrafia e lettering',img='s-penna',cosa='Grafica e calligrafia',
 title='Calligrafia e lettering su misura | AM Atelier Emozionale',
 desc='Calligrafia, lettering e grafica su misura per inviti, biglietti, etichette e nomi. Le lettere scelte una per una, per te o per chi ami. Scrivimi.',
 h1='Calligrafia e lettering su misura',lead='Il lettering è disegnare le parole invece di scriverle. Parto da un nome o da una frase e cerco le lettere che le assomigliano: morbide, eleganti, decise.',
 corpo=[('Cosa posso disegnare per te','<ul><li>Nomi e frasi da stampare o incidere</li><li>Inviti e partecipazioni</li><li>Biglietti ed etichette per i regali</li><li>Segnaposto con i nomi degli invitati</li></ul>'),
 ('Dal foglio all’oggetto','<p>Il lettering può restare su carta oppure finire su qualcosa: <a href="/incisione-laser/">inciso nel legno</a>, <a href="/stampa-personalizzata/">stampato su una federa</a>, scritto sul nastro di una box. Se mi dici prima dove andrà, lo disegno già della misura giusta.</p>')],
 faq=[('Che differenza c’è tra calligrafia e lettering?','La calligrafia è scrivere bene, con un gesto solo. Il lettering è disegnare le lettere, correggendole finché non funzionano insieme.'),('Posso scegliere lo stile?','Sì. Mandami anche una foto di qualcosa che ti piace: mi aiuta più di tante spiegazioni.')]),
]

def ld(*nodi): return '<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':nodi},ensure_ascii=False)+'</script>'
ORG={'@type':'Organization','@id':BASE+'/#atelier','name':NOME,'alternateName':'Atelier Emozionale','url':BASE+'/','logo':BASE+'/img/logo.png','image':BASE+'/img/og.jpg',
 'description':'Atelier di personalizzazione: regali, box, incisione laser, stampa e lettering su misura.','email':'m.arena@live.com','telephone':'+39 353 452 9339',
 'founder':{'@type':'Person','name':'Marika'},'sameAs':['https://www.instagram.com/m_atelieremozionale/'],
 'contactPoint':{'@type':'ContactPoint','contactType':'customer service','telephone':'+39 353 452 9339','email':'m.arena@live.com','availableLanguage':'it'}}

def testa(title,desc,url,extra='',index=True):
    rob='index,follow,max-image-preview:large' if LIVE and index else 'noindex'
    can=f'<link rel="canonical" href="{url}">' if index else ''
    return f'''<!doctype html>
<html lang="it"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{h(title)}</title>
<meta name="description" content="{h(desc)}">
<meta name="robots" content="{rob}">{can}
<meta name="theme-color" content="#fffaf5">
<meta property="og:site_name" content="{NOME}"><meta property="og:title" content="{h(title)}"><meta property="og:description" content="{h(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Scatola regalo rosa con fiocco color rame, collage di carta"><meta property="og:type" content="website"><meta property="og:locale" content="it_IT"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/logo.png" type="image/png"><link rel="apple-touch-icon" href="/img/logo.png">
<link rel="preload" href="/fonts/pinyon-script.woff2" as="font" type="font/woff2" crossorigin>{extra}<link rel="stylesheet" href="/style.css">
</head><body>
<a class="skip" href="#main">Vai al contenuto</a>
<header class="top"><a class="brand" href="/"><img src="/img/logo-s.webp" width="192" height="193" alt=""><span>Atelier Emozionale</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Principale"><a href="/#chi-sono">Chi sono</a><a href="/#servizi">Servizi</a><a href="/#kit">Kit</a><a href="/#lavori">Lavori</a><a href="/#ordinare">Come si ordina</a><a class="btn" href="/#contatti">Scrivimi</a></nav></header>
'''
def piede():
    cred='' if LIVE else '<p class="mini">Proposta di sito di <a href="https://portfolio-product-designer.vercel.app">Romario Muca</a>. Non è ancora il sito ufficiale.</p>'
    serv=''.join(f'<a href="/{p["slug"]}/">{p["nav"]}</a>' for p in PAGINE)
    return f'''<footer><div class="chiusa"><p class="slogan">Non semplici regali. Emozioni da ricordare.</p><img src="/img/logo.webp" width="520" height="523" alt="Logo di {NOME}" loading="lazy"></div>
<div class="mappa"><nav aria-label="Servizi">{serv}</nav><nav aria-label="Piè di pagina"><a href="/#chi-sono">Chi sono</a><a href="/#lavori">Lavori</a><a href="/#ordinare">Come si ordina</a><a href="/#contatti">Contatti</a><a href="https://www.instagram.com/m_atelieremozionale/">Instagram</a></nav>
{cred}</div></footer>
<script src="/app.js" defer></script></body></html>
'''
def scrivi(p,t):
    p=os.path.join(OUT,p);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(t)

# --- home
s=open(HERE+'/home.html').read()
m=s[s.index('<main id="main">'):s.index('<footer>')]
m=m.replace('src="img/','src="/img/')
m=re.sub(r'<img class="art".*?>','''<picture><source media="(max-width:820px)" srcset="/img/hero-m.webp" width="1080" height="994"><img class="art" src="/img/hero.webp" width="2400" height="1250" alt="Collage di carta: una box regalo rosa con fiocco color rame, da cui escono forbici, una candela, una tazza e un pennino" fetchpriority="high"></picture>''',m,flags=re.S)
m=re.sub(r'<h1>.*?</h1><p>.*?</p>','<p class="scritta">Tu mettici<br>la fantasia.<br>Al resto<br>ci penso io.</p><h1>Regali personalizzati e box su misura</h1><p>Con nome, incisione o lettering, per battesimi, matrimoni, compleanni e per tutte le volte che un regalo qualunque non basta.</p>',m,count=1,flags=re.S)
for vecchio,slug,nuovo,cta in [('Kit e confezioni','box-regalo-personalizzate','Box regalo e confezioni','Scopri le box'),('Incisione laser','incisione-laser','Incisione laser','Scopri l’incisione'),('Stampa personalizzata','stampa-personalizzata','Stampa personalizzata','Scopri la stampa'),('Grafica e calligrafia','calligrafia-lettering','Calligrafia e lettering','Scopri il lettering'),('Battesimi, matrimoni, feste','regali-battesimo-comunione-matrimonio','Battesimi, matrimoni, feste','Idee per la festa')]:
    m,n=re.subn(rf'<h3>{vecchio}</h3>(<p>.*?</p>)',lambda x:f'<h3><a href="/{slug}/">{nuovo}</a></h3>{x[1]}',m,count=1);assert n,vecchio
m=m.replace('alt="Marika sorride, con i capelli lunghi viola e delle candele accese alle spalle"','alt="Marika, artista di AM Atelier Emozionale, sorride davanti a delle candele accese"')
for k,a in dict(relax='Tazza e candela di carta ritagliata',spa='Asciugamano, spazzola e mascherina di carta ritagliata',bimbi='Orsetto, matite e borraccia di carta ritagliata',teen='Pochette e auricolari di carta ritagliata').items(): m=m.replace(f'/img/k-{k}.webp" width="640" height="520" alt=""',f'/img/k-{k}.webp" width="640" height="520" alt="{a}"')
if LIVE:
    m=re.sub(r'<section class="voci".*?</section>','',m,flags=re.S); m=re.sub(r'<div><dt>[^<]*</dt><dd>[^<]*<em>\(da confermare\)</em></dd></div>','',m)
pre='<link rel="preload" as="image" href="/img/hero-m.webp" media="(max-width:820px)" fetchpriority="high"><link rel="preload" as="image" href="/img/hero.webp" media="(min-width:821px)" fetchpriority="high">'
T='Regali personalizzati e box su misura | AM Atelier Emozionale'
D='Regali personalizzati con nome, incisione laser e lettering: box, kit e confezioni su misura per battesimi, matrimoni e compleanni. Raccontami la tua idea.'
scrivi('index.html',testa(T,D,BASE+'/',pre+ld(ORG,{'@type':'WebSite','@id':BASE+'/#sito','url':BASE+'/','name':NOME,'inLanguage':'it','publisher':{'@id':BASE+'/#atelier'}}))+m+piede())

# --- servizi
for p in PAGINE:
    url=f'{BASE}/{p["slug"]}/'
    dati=ld(ORG,{'@type':'Service','@id':url+'#servizio','name':p['h1'],'serviceType':p['nav'],'description':p['desc'],'url':url,'provider':{'@id':BASE+'/#atelier'}},
      {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':BASE+'/'},{'@type':'ListItem','position':2,'name':p['nav'],'item':url}]})
    link='/?cosa='+p['cosa'].replace(' ','+')+'#contatti' if p['cosa'] else '/#contatti'
    corpo=''.join(f'<div><h2>{a}</h2>{b}</div>' for a,b in p['corpo'])
    faq=''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in p['faq'])
    altri=''.join(f'<li><a href="/{q["slug"]}/"><img src="/img/{q["img"]}.webp" width="420" height="420" alt="" loading="lazy"><span>{q["nav"]}</span></a></li>' for q in PAGINE if q is not p)
    scrivi(p['slug']+'/index.html',testa(p['title'],p['desc'],url,dati)+f'''<main id="main">
<section class="intro"><div><p class="dove"><a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{p["nav"]}</span></p><h1>{p["h1"]}</h1><p class="lead">{p["lead"]}</p><div class="cta"><a class="btn" href="{link}">Raccontami la tua idea</a><a class="link" href="/#lavori">Guarda i lavori</a></div></div><img src="/img/{p["img"]}.webp" width="840" height="840" alt="" fetchpriority="high"></section>
<section class="corpo">{corpo}</section>
<section class="faq"><h2>Domande frequenti</h2><div>{faq}</div></section>
<section class="altri"><h2>Altro che posso fare</h2><ul>{altri}</ul></section>
</main>
'''+piede())
scrivi('404.html',testa('Pagina non trovata | '+NOME,'Questa pagina non esiste.',BASE+'/',index=False)+'<main id="main"><section class="intro"><div><h1>Qui non c’è niente</h1><p class="lead">La pagina che cerchi non esiste o ha cambiato indirizzo.</p><div class="cta"><a class="btn" href="/">Torna alla home</a></div></div><img src="/img/s-idea.webp" width="840" height="840" alt=""></section></main>'+piede())
scrivi('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{BASE}/{x}</loc></url>\n' for x in ['']+[p['slug']+'/' for p in PAGINE])+'</urlset>\n')
scrivi('robots.txt',f'User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap.xml\n')
scrivi('vercel.json',json.dumps({'trailingSlash':True,'headers':[{'source':'/(img|fonts)/(.*)','headers':[{'key':'Cache-Control','value':'public, max-age=604800, stale-while-revalidate=86400'}]},{'source':'/(.*)','headers':[{'key':'X-Content-Type-Options','value':'nosniff'},{'key':'Referrer-Policy','value':'strict-origin-when-cross-origin'}]}]},indent=1))
for t in [(T,D)]+[(p['title'],p['desc']) for p in PAGINE]: print(len(t[0]),len(t[1]),t[0])
