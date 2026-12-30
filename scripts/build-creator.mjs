import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root=new URL('../',import.meta.url),site='https://ugc-onur.vibecodingturkey.com',person='https://vibecodingturkey.com/onur-huseyin-kocak#person';
export const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function validateSnapshot(d){
  if(d?.username!=='onurhuseyinkocak.ai'||d.source!=='Meta Graph API'||d.days!==30||!Number.isFinite(Date.parse(d.measuredAt))||!Number.isSafeInteger(d.followers)||d.followers<0)throw Error('Invalid creator snapshot');
  if(Date.parse(d.endDate)-Date.parse(d.startDate)!==29*86400000)throw Error('Invalid metric period');
  for(const n of ['views','reach','comments','likes','saves','shares','total_interactions'])if(typeof d.metrics?.[n]!=='number'||!Number.isFinite(d.metrics[n])||d.metrics[n]<0)throw Error('Missing verified metric');
  if(d.campaigns?.length!==2||d.campaigns.map(p=>p.brand).join(',')!=='Brantial,Mostdomain')throw Error('Unexpected campaign');
  if(d.carousels?.length!==3||d.reels?.length!==3)throw Error('Unexpected showcase');
  for(const p of [...d.campaigns,...d.carousels,...d.reels])if(!/^\d+$/.test(p.id)||!/^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/$/.test(p.permalink)||!/^assets\/creator\/\d+\.jpg$/.test(p.poster)||!Number.isFinite(Date.parse(p.publishedAt)))throw Error('Untrusted portfolio media');
  for(const p of d.campaigns)if(!/^assets\/creator\/\d+\.mp4$/.test(p.video))throw Error('Untrusted campaign video');
  if(!(d.peaks?.median?.views>0)||!d.peaks.items?.length||d.peaks.items.some(p=>!['industry','pricing'].includes(p.key)||!(p.metrics?.views>0)||!Number.isFinite(Date.parse(p.publishedAt))))throw Error('Invalid peak figures');
  for(const group of [d.audience?.followers,d.audience?.engaged])for(const k of ['country','age','gender'])if(!(group?.[k]?.total>0)||!group[k].rows?.length||group[k].rows.some(r=>!/^[\w+-]{1,8}$/.test(r.key)||!(r.value>=0)))throw Error('Invalid audience figures');
  return d;
}
const copy={
 "en": {
  "title": "Onur Hüseyin Koçak | AI Creator and Developer, Brand Partnerships",
  "description": "Onur Hüseyin Koçak builds apps with AI and explains AI tools and AI search to an audience in Turkey. Brand work with Brantial and Mostdomain, with Instagram results.",
  "nav": [
   "Results",
   "Work",
   "How I work",
   "About"
  ],
  "cta": "Send a brief",
  "kicker": "Brand partnerships for AI, SaaS and app companies",
  "h": "I use it first.<br>Then I<br>explain it.",
  "intro": "I’m Onur Hüseyin Koçak, an AI creator and developer. I build and publish my own apps with AI, and I explain the tools behind them to an audience in Turkey that saves and shares what it learns.",
  "workcta": "See the work",
  "who": "Onur Hüseyin Koçak",
  "role": "AI creator and developer",
  "availability": "Working with brands remotely",
  "partners": "Paid partnerships",
  "proofnote": "Instagram, {start} to {end}. Source: Meta.",
  "results": "An audience that keeps what it learns.",
  "period": "30-day period",
  "measured": "Measured",
  "source": "Meta Graph API. Followers; other account metrics cover the dates shown. Daily bars use Meta’s day buckets, labelled by the day each bucket starts, so the chart range begins and ends one day before the period above.",
  "daily": "Daily accounts reached",
  "metric": {
   "views": "Views",
   "reach": "Accounts reached",
   "comments": "Comments",
   "saves": "Saves",
   "shares": "Shares",
   "likes": "Likes",
   "total_interactions": "Interactions",
   "followers": "Followers"
  },
  "work": "Three Reels.<br>One client came back.",
  "worksub": "Mostdomain booked a second Reel two months after the first. Every post below links to the original on Instagram.",
  "original": "Original Instagram post",
  "video": "campaign video",
  "sound": "Play with sound",
  "brief": "Brief",
  "delivered": "Delivered",
  "published": "Published",
  "disclosed": "Paid partnership, disclosed in the caption.",
  "campaigns": {
   "Brantial": [
    "AI-search visibility, made clear.",
    "Explain what AI-search visibility means and show how Brantial helps a brand understand where it appears across AI search and answer engines.",
    "AI and SaaS, product walkthrough",
    "One Turkish-language product walkthrough Reel."
   ],
   "Mostdomain": [
    "Domain research, without the shortcuts.",
    "Introduce Mostdomain by explaining domain history and topical fit, without promising automatic rankings.",
    "SEO technology, product explainer",
    "One Turkish-language explainer Reel."
   ]
  },
  "lifetime": "Post-level lifetime measurements",
  "nudge": "Have a product worth explaining?",
  "top": "What people save.",
  "topsub": "Posts from my own channel. Nobody sponsored these.",
  "shelf": [
   "Carousels",
   "Reels"
  ],
  "follow": "attributed follows",
  "craft": "I ship what I talk about.",
  "craftsub": "I design, build and publish my own products, so I know where an AI tool helps and where it breaks.",
  "craftitems": [
   [
    "3D product film",
    "A 3D animated film for Promtable, rendered from code with Remotion."
   ],
   [
    "Web product",
    "promtable.com, an AI tool and prompt catalog. Designed and engineered end to end."
   ],
   [
    "iOS app",
    "Promtable for iPhone: discovery feed, search and community prompts."
   ]
  ],
  "process": "How I work with a product.",
  "processsub": "Scope, timeline and price are agreed in writing before anything is produced.",
  "steps": [
   [
    "Read",
    "I go through your product, its documentation and what people use today instead."
   ],
   [
    "Test",
    "I use it on a real task and note what it does well and where it stops."
   ],
   [
    "Write",
    "The script follows that one task. We agree on every claim before I film."
   ],
   [
    "Publish",
    "I film and edit it myself. The post goes live with the partnership disclosed, and you get the results from Instagram."
   ]
  ],
  "about": "I work on the technical side of AI.",
  "bio": "I build iPhone, iPad and Mac apps with AI and take them all the way to the App Store: CutSense cuts the silences out of talking videos, DidntHappen keeps track of worries that never came true, and Promtable helps people find the right AI skill for a job.",
  "bio2": "On Instagram and YouTube I go into how these tools work: what AI search changes for a website, where coding agents waste tokens, why a login screen alone does not protect an app. I also founded Vibe Coding Turkey and VCT Academy, where I teach people to build software with AI.",
  "profile": "More about Onur",
  "rates": "Two ways to work together.",
  "ratessub": "I quote each project after reading the brief. Length, slide count, language, revisions and channel are written into the scope.",
  "packages": [
   [
    "Reel",
    "A vertical video that shows your product doing one real job. I handle the concept, script, filming and edit.",
    [
     "Product test and script",
     "Filming, screen demo and edit",
     "Published on @onurhuseyinkocak.ai"
    ]
   ],
   [
    "Carousel",
    "A step-by-step explanation people can save and come back to.",
    [
     "Research and copy",
     "Slide design",
     "Published on @onurhuseyinkocak.ai"
    ]
   ]
  ],
  "book": [
   "Ask about a Reel",
   "Ask about a carousel"
  ],
  "rights": "Usage rights, clearly separated.",
  "terms": [
   "Paid ads, boosting, whitelisting / Partnership Ads, Spark Ads and dark posts are not included.",
   "Brand-account reposts, website use, raw files, extra edits, exclusivity and extended usage require a separate written quote.",
   "Ownership is retained. A licence names the asset, platforms, countries, term and permitted edits; no perpetual, transferable or unlimited buyout is included.",
   "AI training, voice cloning, synthetic likeness and sublicensing are excluded unless separately agreed in writing.",
   "Scope, timing and payment are agreed before production. Usage starts only under the written agreement and agreed payment terms.",
   "Sponsored content is disclosed. Views, sales, rankings and conversions are not guaranteed."
  ],
  "contact": "Tell me about your product.",
  "contactsub": "Send the link, the format and your date. I’ll reply with a scope and a price.",
  "email": "Email me",
  "dm": "Message on Instagram",
  "product": "Product URL",
  "brand": "Brand / company",
  "format": "Format",
  "usage": "Usage",
  "usages": [
   "Organic publication",
   "Paid advertising (separate licence)",
   "Not sure yet"
  ],
  "deadline": "Target date / deadline",
  "notes": "What should the audience understand?",
  "draft": "Send the brief",
  "draftnote": "The brief is sent to my inbox and used only to reply to you. If it cannot be sent, an email draft opens instead.",
  "footer": "AI creator and developer. Brand partnerships for AI, SaaS and app companies.",
  "statnote": "Account reach is unique within this period. Post results use lifetime totals and may overlap. No annual total is inferred.",
  "faqtitle": "Questions brands ask.",
  "faq": [
   [
    "How do you price a partnership?",
    "Per project. Send the product, the format and where the content will run, and I reply with a written scope and price before anything is produced."
   ],
   [
    "Are paid ads and whitelisting included?",
    "They are licensed separately. If you plan to run the content as an ad, say so in the brief and I’ll include it in the quote."
   ],
   [
    "Which brands have you worked with?",
    "Brantial, which measures how brands appear in AI answers, and Mostdomain, a marketplace for aged domains. Mostdomain has worked with me twice."
   ],
   [
    "Where do the numbers come from?",
    "From Meta’s own reporting for @onurhuseyinkocak.ai. Account figures cover the 30-day period shown, post figures are lifetime totals, and each one carries its measurement date."
   ],
   [
    "Which languages do you work in?",
    "Content is in Turkish for an audience mostly in Turkey, and in English on request. Briefs and communication run in either language."
   ],
   [
    "How do we start?",
    "Send the product link, the format and your target date through the form, by email or on Instagram."
   ]
  ],
  "dailyavg": "Daily average",
  "audience": "Who is watching",
  "audiencesub": "Followers as Meta reports them; shares are of followers with a reported value.",
  "aud": {
   "country": "Top countries",
   "age": "Age",
   "gender": "Gender"
  },
  "genders": {
   "M": "Men",
   "F": "Women",
   "U": "Not specified"
  },
  "engagednote": "Accounts engaged this month: {share} in {country}; largest age group {age}.",
  "saverate": "Save rate",
  "sharerate": "Share rate",
  "rateformula": [
   "saves ÷ accounts reached",
   "shares ÷ accounts reached"
  ],
  "workemail": "Work email",
  "sending": "Sending your brief…",
  "sent": "Brief received. I will reply by email with a scoped proposal.",
  "sendfail": "The brief could not be sent from this page. An email draft with your answers is ready below.",
  "peak": "Peak carousel",
  "peaks": {
   "industry": "AI industry explainer carousel",
   "pricing": "AI pricing carousel"
  },
  "peakhook": "The AI tools you can use for free.",
  "median": "Median of the {n} most recent carousels",
  "times": "times the median",
  "language": "Türkçe",
  "other": "/tr/",
  "descr": "Onur Hüseyin Koçak is an AI creator and developer from Turkey. He builds and publishes his own apps with AI, including CutSense, DidntHappen and Promtable, and explains AI tools, AI search and software development to an audience mostly in Turkey.",
  "tag": "AI creator",
  "second": "Second Reel for Mostdomain",
  "appsline": "On the App Store:"
 },
 "tr": {
  "title": "Onur Hüseyin Koçak | Yapay Zekâ İçerik Üreticisi ve Geliştirici",
  "description": "Onur Hüseyin Koçak yapay zekâyla uygulama geliştiriyor, yapay zekâ araçlarını ve aramasını anlatıyor. Brantial ve Mostdomain iş birlikleri, Instagram sonuçlarıyla.",
  "nav": [
   "Sonuçlar",
   "İşler",
   "Nasıl çalışıyorum",
   "Hakkımda"
  ],
  "cta": "Brief gönder",
  "kicker": "Yapay zekâ, yazılım ve uygulama markalarıyla iş birliği",
  "h": "Önce<br>kullanıyorum,<br>sonra anlatıyorum.",
  "intro": "Ben Onur Hüseyin Koçak, yapay zekâ içerikleri üreten bir geliştiriciyim. Kendi uygulamalarımı yapay zekâyla yapıp yayınlıyorum, kullandığım araçların nasıl çalıştığını da Instagram’da anlatıyorum.",
  "workcta": "İşlerimi gör",
  "who": "Onur Hüseyin Koçak",
  "role": "Yapay zekâ içerik üreticisi ve geliştirici",
  "availability": "Markalarla uzaktan çalışıyorum",
  "partners": "Ücretli iş birlikleri",
  "proofnote": "Instagram, {start} - {end}. Kaynak: Meta.",
  "results": "Öğrendiğini kaydeden bir kitle.",
  "period": "30 günlük dönem",
  "measured": "Ölçüm",
  "source": "Meta Graph API. Takipçi sayısı günceldir; diğer hesap ölçümleri belirtilen döneme aittir. Günlük çubuklar Meta’nın gün kovalarını kullanır ve kovanın başladığı güne göre etiketlenir; bu yüzden grafik aralığı yukarıdaki dönemden bir gün önce başlar ve biter.",
  "daily": "Günlük erişilen hesap",
  "metric": {
   "views": "Görüntüleme",
   "reach": "Erişilen hesap",
   "comments": "Yorum",
   "saves": "Kaydetme",
   "shares": "Paylaşım",
   "likes": "Beğeni",
   "total_interactions": "Etkileşim",
   "followers": "Takipçi"
  },
  "work": "Üç Reels.<br>Bir marka ikinci kez geldi.",
  "worksub": "Mostdomain ilk videodan iki ay sonra ikincisi için yeniden geldi. Bütün gönderilerin Instagram bağlantısı altında.",
  "original": "Instagram gönderisini aç",
  "video": "iş birliği videosu",
  "sound": "Sesli oynat",
  "brief": "Brief",
  "delivered": "Teslim",
  "published": "Yayın",
  "disclosed": "Ücretli iş birliği, gönderi açıklamasında belirtildi.",
  "campaigns": {
   "Brantial": [
    "AI aramalarında görünürlüğü anlaşılır kılmak.",
    "AI arama görünürlüğünün ne olduğunu açıklamak ve Brantial’ın markalara yapay zekâ arama ve yanıt motorlarında nerede göründüklerini nasıl gösterdiğini anlatmak.",
    "AI ve SaaS, ürün demosu",
    "Türkçe tek ürün demosu Reels videosu."
   ],
   "Mostdomain": [
    "Kestirme vaatler olmadan domain araştırması.",
    "Otomatik sıralama vaadi vermeden, alan adı geçmişini ve konu uyumunu açıklayarak Mostdomain’i tanıtmak.",
    "SEO teknolojisi, ürün anlatımı",
    "Türkçe tek açıklayıcı Reels videosu."
   ]
  },
  "lifetime": "Gönderinin yaşam boyu ölçümleri",
  "nudge": "Anlatılmaya değer bir ürününüz mü var?",
  "top": "En çok kaydedilenler.",
  "topsub": "Kendi kanalımdan, sponsorsuz gönderiler.",
  "shelf": [
   "Carouseller",
   "Reels"
  ],
  "follow": "atfedilen takipçi",
  "craft": "Anlattığım işi kendim de yapıyorum.",
  "craftsub": "Kendi ürünlerimi tasarlayıp geliştiriyor ve yayınlıyorum. Bir yapay zekâ aracının nerede işe yaradığını, nerede tıkandığını oradan biliyorum.",
  "craftitems": [
   [
    "3D ürün filmi",
    "Promtable için 3D animasyon filmi; Remotion ile koddan render edildi."
   ],
   [
    "Web ürünü",
    "promtable.com: AI araç ve prompt kataloğu. Tasarımı ve mühendisliği uçtan uca bana ait."
   ],
   [
    "iOS uygulaması",
    "iPhone için Promtable: keşif akışı, arama ve topluluk promptları."
   ]
  ],
  "process": "Bir ürünü nasıl ele alıyorum?",
  "processsub": "Kapsam, takvim ve fiyat işe başlamadan önce yazılı olarak netleşir.",
  "steps": [
   [
    "Okuyorum",
    "Ürününüzü, dokümanlarını ve insanların bugün onun yerine ne kullandığını inceliyorum."
   ],
   [
    "Deniyorum",
    "Ürünü sahici bir işte kullanıp neyi iyi yaptığını, nerede tıkandığını not alıyorum."
   ],
   [
    "Yazıyorum",
    "Senaryoyu o iş üzerinden kuruyorum. Videoda geçecek her iddiayı çekimden önce birlikte onaylıyoruz."
   ],
   [
    "Yayınlıyorum",
    "Çekimi ve kurguyu kendim yapıyorum. Gönderi iş birliği etiketiyle çıkıyor, Instagram sonuçlarını size iletiyorum."
   ]
  ],
  "about": "İşin teknik tarafındayım.",
  "bio": "Yapay zekâyla iPhone, iPad ve Mac uygulamaları geliştirip App Store’a kadar götürüyorum. CutSense konuşmalı videolardaki sessiz yerleri kesiyor, DidntHappen korktuğunuz şeylerin olup olmadığının kaydını tutuyor, Promtable da işinize uyan yapay zekâ becerisini buluyor.",
  "bio2": "Instagram ve YouTube’da bu araçların nasıl çalıştığını anlatıyorum: yapay zekâ araması bir site için neyi değiştiriyor, kod yazan ajanlar nerede boşuna token harcıyor, login ekranı bir uygulamayı korumaya neden yetmiyor. Vibe Coding Turkey ve VCT Academy’nin de kurucusuyum, orada yapay zekâyla yazılım geliştirmeyi öğretiyorum.",
  "profile": "Onur hakkında daha fazla",
  "rates": "Birlikte iki şekilde çalışabiliriz.",
  "ratessub": "Briefi okuduktan sonra projeye özel fiyat veriyorum. Süre, slayt sayısı, dil, revizyon ve yayın yeri kapsamda yazıyor.",
  "packages": [
   [
    "Reels",
    "Ürününüzü tek bir işin başında gösteren dikey video. Fikir, senaryo, çekim ve kurgu bende.",
    [
     "Ürün testi ve senaryo",
     "Çekim, ekran demosu ve kurgu",
     "@onurhuseyinkocak.ai hesabında yayın"
    ]
   ],
   [
    "Carousel",
    "İnsanların kaydedip sonra dönüp bakacağı adım adım anlatım.",
    [
     "Araştırma ve metin",
     "Slayt tasarımı",
     "@onurhuseyinkocak.ai hesabında yayın"
    ]
   ]
  ],
  "book": [
   "Reels için yaz",
   "Carousel için yaz"
  ],
  "rights": "Kullanım hakları ayrıca netleşir.",
  "terms": [
   "Ücretli reklam, boost, whitelisting / Partnership Ads, Spark Ads ve dark post kullanımı fiyata dahil değildir.",
   "Marka hesabında yeniden paylaşım, web sitesinde kullanım, ham dosyalar, ek kurgu, münhasırlık ve uzatılmış kullanım ayrı yazılı teklif gerektirir.",
   "Hak sahipliği korunur. Lisans; içerik, platform, ülke, süre ve izin verilen düzenlemeleri belirtir. Süresiz, devredilebilir veya sınırsız hak devri dahil değildir.",
   "AI eğitimi, ses klonlama, yapay benzerlik üretimi ve alt lisanslama ayrıca yazılı anlaşılmadıkça kapsam dışıdır.",
   "Üretim öncesinde kapsam, takvim ve ödeme koşulları yazılı belirlenir. Kullanım, yazılı anlaşma ve kararlaştırılan ödeme koşulları doğrultusunda başlar.",
   "Sponsorlu içerik açıkça belirtilir. Görüntüleme, satış, sıralama ve dönüşüm garantisi verilmez."
  ],
  "contact": "Ürününüzü anlatın.",
  "contactsub": "Bağlantıyı, istediğiniz formatı ve tarihi gönderin. Kapsam ve fiyatla döneyim.",
  "email": "E-posta ile ulaş",
  "dm": "Instagram’dan yaz",
  "product": "Ürün bağlantısı",
  "brand": "Marka / şirket",
  "format": "Format",
  "usage": "Kullanım",
  "usages": [
   "Organik yayın",
   "Ücretli reklam (ayrı lisans)",
   "Henüz net değil"
  ],
  "deadline": "Hedef tarih / teslim zamanı",
  "notes": "İzleyici neyi anlamalı?",
  "draft": "Briefi gönder",
  "draftnote": "Brief gelen kutuma iletilir ve yalnızca size yanıt vermek için kullanılır. Gönderilemezse e-posta taslağı açılır.",
  "footer": "Yapay zekâ içerik üreticisi ve geliştirici. Yapay zekâ, yazılım ve uygulama markalarıyla iş birliği.",
  "statnote": "Hesap erişimi dönem içinde tekildir. Gönderi ölçümleri yaşam boyudur ve birbiriyle örtüşebilir. Yıllık toplam türetilmez.",
  "faqtitle": "Markaların sorduğu sorular.",
  "faq": [
   [
    "Fiyatı nasıl belirliyorsunuz?",
    "Projeye göre. Ürünü, formatı ve içeriğin nerede yayınlanacağını yazın, üretime başlamadan önce yazılı kapsam ve fiyatla döneyim."
   ],
   [
    "Reklamda kullanım fiyata dahil mi?",
    "Reklam ve whitelisting ayrıca lisanslanıyor. İçeriği reklamda kullanacaksanız briefte belirtin, teklife ekleyeyim."
   ],
   [
    "Hangi markalarla çalıştınız?",
    "Markaların yapay zekâ cevaplarında nasıl göründüğünü ölçen Brantial ve geçmişi olan alan adları satan Mostdomain. Mostdomain ile iki kez çalıştık."
   ],
   [
    "Rakamların kaynağı ne?",
    "Meta’nın @onurhuseyinkocak.ai için verdiği ölçümler. Hesap rakamları gösterilen 30 günü, gönderi rakamları yayından ölçüm gününe kadarki toplamı kapsıyor."
   ],
   [
    "Hangi dillerde çalışıyorsunuz?",
    "İçerikler Türkçe, kitlenin çoğu Türkiye’de. İsterseniz İngilizce de hazırlıyorum. Yazışma iki dilde de olur."
   ],
   [
    "Nasıl başlıyoruz?",
    "Ürün bağlantısını, formatı ve hedef tarihi formdan, mailden ya da Instagram’dan gönderin."
   ]
  ],
  "dailyavg": "Günlük ortalama",
  "audience": "Kim izliyor",
  "audiencesub": "Meta’nın raporladığı takipçi dağılımı; oranlar değeri raporlanan takipçiler üzerindendir.",
  "aud": {
   "country": "İlk ülkeler",
   "age": "Yaş",
   "gender": "Cinsiyet"
  },
  "genders": {
   "M": "Erkek",
   "F": "Kadın",
   "U": "Belirtilmemiş"
  },
  "engagednote": "Bu ay etkileşime geçen hesaplar: {share} {country}; en büyük yaş grubu {age}.",
  "saverate": "Kaydetme oranı",
  "sharerate": "Paylaşım oranı",
  "rateformula": [
   "kaydetme ÷ erişilen hesap",
   "paylaşım ÷ erişilen hesap"
  ],
  "workemail": "İş e-postası",
  "sending": "Brief gönderiliyor…",
  "sent": "Brief ulaştı. Kapsamı belirli bir teklifle e-postayla döneceğim.",
  "sendfail": "Brief bu sayfadan gönderilemedi. Yanıtlarınızı içeren e-posta taslağı aşağıda hazır.",
  "peak": "En yüksek carousel",
  "peaks": {
   "industry": "Yapay zekâ sektör analizi carousel",
   "pricing": "Yapay zekâ fiyatlandırma carousel"
  },
  "peakhook": "Ücretsiz yapay zekâ araçları.",
  "median": "Son {n} carouselin medyanı",
  "times": "medyanın katı",
  "language": "English",
  "other": "/",
  "descr": "Onur Hüseyin Koçak, yapay zekâ içerik üreticisi ve geliştirici. CutSense, DidntHappen ve Promtable dahil kendi uygulamalarını yapay zekâyla geliştirip yayınlıyor; yapay zekâ araçlarını, yapay zekâ aramasını ve yazılım geliştirmeyi Türkiye’deki takipçilerine anlatıyor.",
  "tag": "Yapay zekâ",
  "second": "Mostdomain için ikinci Reels",
  "appsline": "App Store’da:"
 }
};
// Approved display titles for the showcase posts; a post without one gets a neutral title, never its raw caption.
const titles={'18107535647276122':['Free alternatives to paid AI tools','Ücretli AI araçlarına ücretsiz alternatifler'],'17995140194843320':['Five free repos that cut Claude Code and Codex token waste','Claude Code ve Codex’te token israfını azaltan 5 ücretsiz repo'],'18135992308643364':['Seven free repos to build with Claude Code','Claude Code için 7 ücretsiz repo'],'18128790184621531':['SEO vs GEO: what changes','SEO ve GEO farkı'],'18127658746529604':['GEO explained: 1,500 clicks in a week','GEO nedir: 1 haftada 1500 tık'],'17951586627240097':['Why a login screen is not enough','Login ekranı neden yetmez']};
// Editorial showcase. Only posts whose covers a person has reviewed (no third-party people, logos or political imagery) are listed here;
// the sync measures exactly these, and any other post that ever reaches the snapshot renders as a text tile with a neutral title.
export const approved={carousels:['18107535647276122','17995140194843320','18135992308643364'],reels:['18128790184621531','18127658746529604','17951586627240097']};
const covers=new Set([...approved.carousels,...approved.reels]);
const brands={Brantial:['/assets/brands/brantial.svg',394,76],Mostdomain:['/assets/brands/mostdomain.png',512,155]};
const sponsors={Brantial:['https://brantial.ai/','https://www.instagram.com/brantialai/'],Mostdomain:['https://www.mostdomain.com/','https://www.instagram.com/mostdomain/']};
// Later posts for a brand that already has a case. Shown as a link, without figures the snapshot does not measure.
const repeats={Mostdomain:{url:'https://www.instagram.com/reel/DhS21mmuGAF/',publishedAt:'2026-12-23',en:'What to check before buying an aged domain: backlinks, organic traffic and spam score.',tr:'Eski domain alırken nelere bakılır: backlink, organik trafik ve spam skoru.'}};
const apps=[['CutSense','https://apps.apple.com/us/app/id6770024868'],['DidntHappen','https://apps.apple.com/us/app/id6762467761'],['Promtable','https://apps.apple.com/us/app/id6770004106']];
const social=`<meta property="og:image" content="${site}/assets/img/og-onur.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Onur Hüseyin Koçak, AI creator and developer, at a recording microphone"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${site}/assets/img/og-onur.jpg">`;
const instagram='https://www.instagram.com/onurhuseyinkocak.ai/',dm='https://ig.me/m/onurhuseyinkocak.ai';
const num=(v,lang)=>v===null?'-':v.toLocaleString(lang==='tr'?'tr-TR':'en-US');
const date=(s,lang)=>new Date(s).toLocaleDateString(lang==='tr'?'tr-TR':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const mail=(subject='Brand partnership')=>'mailto:info@vibecodingturkey.com?subject='+encodeURIComponent(subject);
const out='<span class="arr out" aria-hidden="true">→</span>',go='<span class="arr" aria-hidden="true">→</span>',ext=' target="_blank" rel="noopener noreferrer"';
const has=path=>existsSync(new URL(path,root));
const poster=p=>{const small=p.poster.replace(/\.jpg$/,'-720.webp');return '/'+(has(small)?small:p.poster);};
const title=(p,lang)=>titles[p.id]?.[lang==='tr'?1:0]??(lang==='tr'?'Instagram gönderisi':'Instagram post');
// The published snapshot carries figures only: no captions, media paths or anything else a visitor's browser does not need.
export const publicSnapshot=d=>{const item=p=>({id:p.id,brand:p.brand,title:title(p,'en'),permalink:p.permalink,publishedAt:p.publishedAt,metrics:p.metrics});return{source:d.source,username:d.username,followers:d.followers,measuredAt:d.measuredAt,days:d.days,startDate:d.startDate,endDate:d.endDate,metrics:d.metrics,daily:d.daily,campaigns:d.campaigns.map(item),carousels:d.carousels.map(item),reels:d.reels.map(item),peaks:d.peaks,audience:d.audience};};
function legalLinks(lang){return [[lang==='tr'?'/tr/gizlilik':'/en/privacy',lang==='tr'?'Gizlilik':'Privacy'],[lang==='tr'?'/tr/sozlesme':'/en/terms',lang==='tr'?'Kullanım koşulları':'Terms'],[lang==='tr'?'/tr/iade-politikasi':'/en/refund-policy',lang==='tr'?'İade ve iptal':'Refunds']].map(([path,label])=>`<a href="https://vibecodingturkey.com${path}">${label}</a>`).join('');}
const fonts='<link rel="preload" href="/assets/fonts/archivo-variable.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/manrope-variable.woff2" as="font" type="font/woff2" crossorigin>';
const themes='<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f3f3ef" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0c0e11" media="(prefers-color-scheme: dark)">';
export function render(d,lang='en'){
  validateSnapshot(d);const c=copy[lang],url=site+(lang==='tr'?'/tr/':'/'),home=lang==='tr'?'/tr/':'/';
  const ld={'@context':'https://schema.org','@graph':[{'@type':'Person','@id':person,name:'Onur Hüseyin Koçak',alternateName:['Onur Koçak','Onur Huseyin Kocak','onurhuseyinkocak.ai'],url:site+'/onur-huseyin-kocak/',jobTitle:['AI Creator','Software Developer'],description:c.descr,image:{'@type':'ImageObject','@id':site+'/#portrait',contentUrl:site+'/assets/img/onur-900.webp',caption:'Onur Hüseyin Koçak, AI creator and developer, at a recording microphone.',representativeOfPage:true,license:site+'/usage-rights/',acquireLicensePage:site+'/#brief',creditText:'Onur Hüseyin Koçak'},knowsLanguage:['tr','en'],knowsAbout:['Artificial intelligence','AI tools','AI search','Generative engine optimization','AI-assisted software development','iOS app development','SaaS','Vibe coding'],homeLocation:{'@type':'Place',name:'Bangkok, Thailand'},sameAs:[instagram,'https://www.youtube.com/@onurhuseyinkocak','https://github.com/onurhuseyinkocak','https://www.linkedin.com/in/onurhuseyinkocak','https://www.tiktok.com/@onurhuseyinkocak.ai','https://onur.vibecodingturkey.com/'],worksFor:{'@type':'Organization',name:'Vibe Coding Turkey',url:'https://vibecodingturkey.com'}},{'@type':'WebPage','@id':url+'#page',url,name:c.title,inLanguage:lang,about:{'@id':person},primaryImageOfPage:{'@id':site+'/#portrait'},dateModified:d.measuredAt},...c.packages.map(([name,description],i)=>({'@type':'Service','@id':site+'/#format-'+i,name,description,provider:{'@id':person}}))]};
  ld['@graph'].push(...d.campaigns.map(p=>({'@type':'VideoObject',name:p.brand+': '+c.campaigns[p.brand][0],description:c.campaigns[p.brand][1],thumbnailUrl:site+'/'+p.poster,contentUrl:site+'/'+p.video,uploadDate:new Date(p.publishedAt).toISOString(),creator:{'@id':person},url:p.permalink,about:{'@type':'Organization',name:p.brand,url:sponsors[p.brand][0],sameAs:[sponsors[p.brand][1]]}})),{'@type':'FAQPage','@id':url+'#faq',mainEntity:c.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  const stats=[['views',d.metrics.views],['reach',d.metrics.reach],['comments',d.metrics.comments],['saves',d.metrics.saves],['shares',d.metrics.shares],['likes',d.metrics.likes],['total_interactions',d.metrics.total_interactions],['followers',d.followers]];
  const label=k=>k==='saved'?c.metric.saves:c.metric[k];
  const post=(p,k)=>`<span data-post-id="${p.id}" data-post-metric="${k}">${num(p.metrics[k]??null,lang)}</span>`;
  const plate=(brand,href)=>{const[src,w,h]=brands[brand];const img=`<img src="${src}" alt="${esc(brand)}" width="${w}" height="${h}" loading="lazy">`;return href?`<a class="plate" href="${href}">${img}</a>`:`<span class="plate">${img}</span>`;};
  const measured=`<time data-post-measured datetime="${d.measuredAt}">${date(d.measuredAt,lang)}</time>`;
  const head=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.title)}</title><meta name="description" content="${esc(c.description)}"><meta name="robots" content="index,follow,max-image-preview:large">${themes}<link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${site}/"><link rel="alternate" hreflang="tr" href="${site}/tr/"><link rel="alternate" hreflang="x-default" href="${site}/"><meta property="og:type" content="website"><meta property="og:site_name" content="Onur Hüseyin Koçak"><meta property="og:locale" content="${lang==='tr'?'tr_TR':'en_US'}"><meta property="og:title" content="${esc(c.title)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${url}">${social}<link rel="icon" href="/assets/favicon.svg">${fonts}<link rel="stylesheet" href="/creator.css"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><script defer src="/creator.js"></script></head>`;
  const header=`<body><a class="skip" href="#main">${lang==='tr'?'İçeriğe geç':'Skip to content'}</a>
<header class="header"><div class="wrap header-in"><a class="wordmark" href="${home}">Onur H. Koçak<span>${c.tag}</span></a><nav aria-label="${lang==='tr'?'Ana gezinme':'Main navigation'}">${['results','work','process','about'].map((id,i)=>`<a href="#${id}">${c.nav[i]}</a>`).join('')}</nav><div class="header-actions"><a class="language" href="${c.other}" lang="${lang==='tr'?'en':'tr'}" hreflang="${lang==='tr'?'en':'tr'}">${c.language}</a><a class="button small" href="#brief">${c.cta}</a></div></div></header>`;
  const hero=`<section class="hero wrap"><div class="hero-copy"><p class="eyebrow">${c.kicker}</p><h1>${c.h}</h1><p class="intro">${c.intro}</p><div class="hero-actions"><a class="button" href="#brief">${c.cta} ${go}</a><a class="text-link" href="#work">${c.workcta}</a></div></div>
<figure class="stack" data-tilt><div class="stack-scene"><img class="stack-cover stack-a" src="${poster(d.campaigns[0])}" alt="${esc(d.campaigns[0].brand+' Reel')}" width="720" height="1280" decoding="async" fetchpriority="low"><img class="stack-portrait" src="/assets/img/onur-900.webp" srcset="/assets/img/onur-900.webp 900w, /assets/img/onur-1170.webp 1170w" sizes="(max-width: 760px) 92vw, 520px" alt="${esc(c.who+', '+c.role)}" width="900" height="520" fetchpriority="high"><img class="stack-cover stack-b" src="${poster(d.campaigns[1])}" alt="${esc(d.campaigns[1].brand+' Reel')}" width="720" height="1280" decoding="async" fetchpriority="low"></div><figcaption><strong>${c.who}</strong><span>${c.role}</span><span>${c.availability}</span></figcaption></figure></section>
<section class="proof wrap" aria-label="${esc(c.partners)}"><div class="proof-brands"><p class="label">${c.partners}</p>${d.campaigns.map(p=>plate(p.brand,'#case-'+p.id)).join('')}</div><dl class="proof-stats">${[['views',d.metrics.views],['reach',d.metrics.reach],['followers',d.followers]].map(([k,v])=>`<div><dt>${c.metric[k]}</dt><dd data-account="${k}">${num(v,lang)}</dd></div>`).join('')}</dl><p class="proof-note"><a href="#results">${c.proofnote.replace('{start}',date(d.startDate,lang)).replace('{end}',date(d.endDate,lang))}</a></p></section>`;
  const top1=d.peaks.items[0],rows=[...d.peaks.items.map(p=>[c.peaks[p.key],p.metrics.views,p.key==='industry'?'bar-peak':'bar-other']),[c.median.replace('{n}',d.peaks.median.sample),d.peaks.median.views,'bar-median']],widest=Math.max(...rows.map(r=>r[1]));
  const ratio=(top1.metrics.views/d.peaks.median.views).toLocaleString(lang==='tr'?'tr-TR':'en-US',{maximumFractionDigits:1});
  const peak=`<div class="peak" role="group" aria-labelledby="peak-title"><div class="deck" aria-hidden="true">${['03','02','01'].map((k,i)=>`<div class="slide d${3-i}"><b>${k}</b><i></i><i></i><i></i></div>`).join('')}<div class="slide slide-front"><span>${c.peakhook}</span><small>1/10</small></div></div><div class="peak-body"><p class="label">${c.peak}</p><h3 id="peak-title">${c.peaks[top1.key]}</h3><p class="peak-views"><b>${num(top1.metrics.views,lang)}</b> ${c.metric.views.toLowerCase()}</p><dl class="rank-metrics">${[['reach','reach'],['saved','saves'],['shares','shares']].map(([k,l])=>`<div><dt>${c.metric[l]}</dt><dd>${num(top1.metrics[k]??null,lang)}</dd></div>`).join('')}</dl><ul class="bars">${rows.map(([name,value,kind])=>`<li class="${kind}"><span>${name}</span><b>${num(value,lang)}</b><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="${Math.max(1.5,value/widest*100).toFixed(2)}" height="6" rx="0.6" ry="3"/></svg></li>`).join('')}</ul><p class="peak-times"><strong>${ratio}×</strong> ${c.times}</p><p class="source">${c.lifetime}. Meta Graph API, <time datetime="${d.measuredAt}">${date(d.measuredAt,lang)}</time>. ${c.published} <time datetime="${top1.publishedAt}">${date(top1.publishedAt,lang)}</time>.</p></div></div>`;
  const pct=(value,total)=>(value/total*100).toLocaleString(lang==='tr'?'tr-TR':'en-US',{maximumFractionDigits:1})+'%',region=new Intl.DisplayNames([lang],{type:'region'}),F=d.audience.followers,E=d.audience.engaged;
  const place=key=>{try{return region.of(key)??key;}catch{return key;}};
  const bars=(rows,total,name)=>`<ul class="bars">${rows.map(r=>`<li class="bar-other"><span>${esc(name(r.key))}</span><b>${pct(r.value,total)}</b><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="${Math.max(1.5,r.value/total*100).toFixed(2)}" height="6" rx="0.6" ry="3"/></svg></li>`).join('')}</ul>`;
  const ages=[...F.age.rows].sort((a,b)=>a.key.localeCompare(b.key));
  const audience=`<div class="audience" role="group" aria-labelledby="audience-title"><div class="audience-head"><h3 id="audience-title">${c.audience}</h3><p>${c.audiencesub}</p></div><div class="audience-grid"><div><p class="label">${c.aud.country}</p>${bars(F.country.rows.slice(0,3),F.country.total,place)}</div><div><p class="label">${c.aud.age}</p>${bars(ages,F.age.total,k=>k)}</div><div><p class="label">${c.aud.gender}</p>${bars(F.gender.rows,F.gender.total,k=>c.genders[k]??k)}</div></div><p class="source">${c.engagednote.replace('{share}',pct(E.country.rows[0].value,E.country.total)).replace('{country}',esc(place(E.country.rows[0].key))).replace('{age}',esc(E.age.rows[0].key))} Meta Graph API, <time datetime="${d.measuredAt}">${date(d.measuredAt,lang)}</time>.</p></div>`;
  const results=`<section id="results" class="results wrap" aria-labelledby="results-title"><div class="section-top"><h2 id="results-title">${c.results}</h2><p class="period">@onurhuseyinkocak.ai<br>${c.period}<br><time data-period="startDate" datetime="${d.startDate}">${date(d.startDate,lang)}</time> - <time data-period="endDate" datetime="${d.endDate}">${date(d.endDate,lang)}</time></p></div><div class="metric-layout"><div class="lead-metric"><span>${c.metric.views}</span><strong data-account="views">${num(d.metrics.views,lang)}</strong><p class="lead-note">${c.dailyavg}: <b>${num(Math.round(d.metrics.views/d.days),lang)}</b> ${c.metric.views.toLowerCase()}</p></div><dl class="metrics">${stats.slice(1).map(([key,value])=>`<div><dt>${c.metric[key]}</dt><dd data-account="${key}">${num(value,lang)}</dd></div>`).join('')}</dl></div>${audience}${peak}<p class="source">${c.source} ${c.measured}: <time data-measured datetime="${d.measuredAt}">${date(d.measuredAt,lang)}</time>. ${c.statnote}</p></section>`;
  const work=`<section id="work" class="work wrap" aria-labelledby="work-title"><div class="section-top"><h2 id="work-title">${c.work}</h2><p class="section-description">${c.worksub}</p></div>${d.campaigns.map(p=>{const t=c.campaigns[p.brand];return `<article class="case" id="case-${p.id}" aria-labelledby="case-title-${p.id}"><div class="case-media"><video controls playsinline preload="none" poster="${poster(p)}"${has(p.video.replace(/\.mp4$/,'-preview.mp4'))?` data-preview="/${p.video.replace(/\.mp4$/,'-preview.mp4')}"`:''} aria-label="${esc(p.brand+', '+c.video)}" width="540" height="960"><source src="/${p.video}" type="video/mp4"><a href="${p.permalink}">${c.original}</a></video><button class="sound" type="button" aria-label="${esc(p.brand+': '+c.sound)}" hidden>${c.sound}</button></div><div class="case-body"><div class="case-head">${plate(p.brand)}<p class="case-tags">${t[2]}</p></div><h3 id="case-title-${p.id}">${t[0]}</h3><dl class="case-story"><div><dt>${c.brief}</dt><dd>${t[1]}</dd></div><div><dt>${c.delivered}</dt><dd>${t[3]} ${c.published} <time datetime="${p.publishedAt}">${date(p.publishedAt,lang)}</time>. ${c.disclosed}</dd></div></dl><dl class="case-rates">${[['saved',c.saverate,0],['shares',c.sharerate,1]].map(([k,name,i])=>`<div><dt>${name} <small>${c.rateformula[i]}</small></dt><dd>${pct(p.metrics[k],p.metrics.reach)}</dd></div>`).join('')}</dl><dl class="case-metrics">${['saved','shares','reach','views'].map(k=>`<div><dt>${label(k)}</dt><dd>${post(p,k)}</dd></div>`).join('')}</dl><p class="source">${c.lifetime}. Meta Graph API, ${measured}.</p><a class="text-link" href="${p.permalink}"${ext}>${c.original} ${out}</a>${repeats[p.brand]?`<div class="case-repeat"><p class="label">${c.second}, <time datetime="${repeats[p.brand].publishedAt}">${date(repeats[p.brand].publishedAt,lang)}</time></p><p>${repeats[p.brand][lang]}</p><a class="text-link" href="${repeats[p.brand].url}"${ext}>${c.original} ${out}</a></div>`:''}</div></article>`}).join('')}<p class="nudge">${c.nudge} <a class="text-link" href="#brief">${c.cta} ${go}</a></p></section>`;
  const shelf=(items,name,kind)=>`<div class="shelf shelf-${kind}"><h3>${name}</h3><ol>${items.filter(p=>covers.has(p.id)).map(p=>`<li><a class="cover" href="${p.permalink}"${ext}><img src="${poster(p)}" alt="${esc(title(p,lang)+', Instagram '+(kind==='reel'?'Reel':'carousel')+(lang==='tr'?' kapağı':' cover'))}" width="720" height="${kind==='reel'?1280:900}" loading="lazy" decoding="async"></a><div class="rank"><p class="rank-title">${esc(title(p,lang))}</p><p class="rank-views">${post(p,'views')} <small>${c.metric.views.toLowerCase()}</small></p><dl class="rank-metrics">${['saved','shares'].map(k=>`<div><dt>${label(k)}</dt><dd>${post(p,k)}</dd></div>`).join('')}</dl>${typeof p.metrics.follows==='number'?`<p class="follows">+${post(p,'follows')} ${c.follow}</p>`:''}<p class="rank-date"><time datetime="${p.publishedAt}">${date(p.publishedAt,lang)}</time></p></div></li>`).join('')}</ol></div>`;
  const top=`<section id="top" class="top wrap" aria-labelledby="top-title"><div class="section-top"><h2 id="top-title">${c.top}</h2><p class="section-description">${c.topsub}</p></div><div class="shelves">${shelf(d.carousels,c.shelf[0],'carousel')}${shelf(d.reels,c.shelf[1],'reel')}</div><p class="source">${c.lifetime}. Meta Graph API, ${measured}.</p></section>`;
  const craft=`<section id="craft" class="craft wrap" aria-labelledby="craft-title"><div class="section-top"><h2 id="craft-title">${c.craft}</h2><p class="section-description">${c.craftsub}</p></div><div class="craft-grid"><figure class="craft-film"><video controls muted loop playsinline preload="none" data-autoplay poster="/assets/craft/promtable-3d.webp" aria-label="${esc(c.craftitems[0][1])}" width="540" height="960"><source src="/assets/craft/promtable-3d.mp4" type="video/mp4"></video><figcaption><strong>${c.craftitems[0][0]}</strong><span>${c.craftitems[0][1]}</span></figcaption></figure><figure class="craft-web"><img src="/assets/craft/promtable-web.webp" alt="${esc(c.craftitems[1][1])}" width="1280" height="800" loading="lazy" decoding="async"><figcaption><strong>${c.craftitems[1][0]}</strong><span>${c.craftitems[1][1]}</span><a class="text-link" href="https://promtable.com"${ext}>promtable.com ${out}</a></figcaption></figure><figure class="craft-app"><img src="/assets/craft/promtable-ios.webp" alt="${esc(c.craftitems[2][1])}" width="720" height="1566" loading="lazy" decoding="async"><figcaption><strong>${c.craftitems[2][0]}</strong><span>${c.craftitems[2][1]}</span></figcaption></figure></div><p class="source">${c.appsline} ${apps.map(([name,url])=>`<a href="${url}"${ext}>${name}</a>`).join(', ')}</p></section>`;
  const process=`<section id="process" class="process wrap" aria-labelledby="process-title"><div class="section-top"><h2 id="process-title">${c.process}</h2><p class="section-description">${c.processsub}</p></div><ol class="steps">${c.steps.map(([name,text])=>`<li><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol></section>`;
  const rates=`<section id="rates" class="rates wrap" aria-labelledby="rates-title"><div class="section-top"><h2 id="rates-title">${c.rates}</h2><p class="section-description">${c.ratessub}</p></div><div class="rate-list">${c.packages.map(([name,desc,included],i)=>`<article class="rate"><div class="rate-what"><h3>${name}</h3><p>${desc}</p><ul>${included.map(s=>`<li>${s}</li>`).join('')}</ul></div><a class="button" href="#brief" data-format="${i}">${c.book[i]} ${go}</a></article>`).join('')}</div><details class="rights"><summary>${c.rights} <span aria-hidden="true">+</span></summary><ul>${c.terms.map(s=>`<li>${s}</li>`).join('')}</ul></details></section>`;
  const faq=`<section id="faq" class="questions wrap" aria-labelledby="faq-title"><div class="section-top"><h2 id="faq-title">${c.faqtitle}</h2></div><div class="faq">${c.faq.map(([q,a])=>`<details><summary>${q} <span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div></section>`;
  const about=`<section id="about" class="about wrap" aria-labelledby="about-title"><div class="about-grid"><h2 id="about-title">${c.about}</h2><div><p>${c.bio}</p><p>${c.bio2}</p><div class="about-links"><a class="text-link" href="/${lang==='tr'?'tr/':''}onur-huseyin-kocak/">${c.profile} ${go}</a><a class="text-link" href="${instagram}"${ext}>Instagram ${out}</a><a class="text-link" href="https://www.youtube.com/@onurhuseyinkocak"${ext}>YouTube ${out}</a></div></div></div></section>`;
  const brief=`<section id="brief" class="contact" aria-labelledby="brief-title"><div class="wrap contact-grid"><div><h2 id="brief-title">${c.contact}</h2><p>${c.contactsub}</p><div class="contact-links"><a class="text-link" href="${mail()}">info@vibecodingturkey.com ${go}</a><a class="text-link" href="${dm}"${ext}>${c.dm} ${out}</a></div></div><form id="brief-form" data-sending="${esc(c.sending)}" data-sent="${esc(c.sent)}" data-fail="${esc(c.sendfail)}"><label>${c.brand}<input name="brand" autocomplete="organization" required maxlength="120"></label><label>${c.workemail}<input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="200"></label><label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><label>${c.product}<input name="product" type="url" inputmode="url" autocomplete="url" required maxlength="2000" placeholder="https://"></label><div class="form-row"><label>${c.format}<select name="format">${c.packages.map(([n])=>`<option>${n}</option>`).join('')}</select></label><label>${c.usage}<select name="usage">${c.usages.map(n=>`<option>${n}</option>`).join('')}</select></label></div><label>${c.deadline}<input name="deadline" autocomplete="off" maxlength="160"></label><label>${c.notes}<textarea name="notes" rows="3" autocomplete="off" maxlength="1600"></textarea></label><button class="button" type="submit">${c.draft} ${go}</button><p id="form-status" class="form-note" role="status">${c.draftnote}</p><a id="draft-link" class="text-link" hidden>${c.email} ${go}</a></form></div></section>`;
  const footer=`<footer class="wrap footer"><div><strong>Onur Hüseyin Koçak</strong><p>${c.footer}</p></div><div class="footer-links"><a href="https://ugc-mine.vibecodingturkey.com/${lang==='tr'?'tr/':''}">${lang==='tr'?'Güzellik ve yaşam tarzı UGC: Mine Koçak':'Beauty & lifestyle UGC: Mine Koçak'}</a><a href="https://vibecodingturkey.com">Vibe Coding Turkey</a><a href="https://academy.vibecodingturkey.com/kaynaklar">VCT Academy</a><a href="${c.other}" lang="${lang==='tr'?'en':'tr'}" hreflang="${lang==='tr'?'en':'tr'}">${c.language}</a>${legalLinks(lang)}</div><span>© ${new Date(d.measuredAt).getUTCFullYear()} Onur Hüseyin Koçak</span></footer><div class="dock" data-dock><span>${c.role}</span><a class="button small" href="#brief">${c.cta}</a></div></body></html>`;
  return `${head}${header}
<main id="main">${hero}
${results}
${top}
${work}
${craft}
${process}
${rates}
${faq}
${about}
${brief}</main>
${footer}`;
}
function supportingPages(d){
  const graph=JSON.parse(render(d,'en').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const who=graph.find(p=>p['@type']==='Person'),services=graph.filter(p=>p['@type']==='Service'),videos=graph.filter(p=>p['@type']==='VideoObject');
  const day=date(d.measuredAt,'en'),en=copy.en,by=Object.fromEntries(d.campaigns.map(p=>[p.brand,p])),n=v=>num(v??null,'en');
  const crumbs=(path,name)=>({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Onur Hüseyin Koçak',item:site+'/'},{'@type':'ListItem',position:2,name,item:site+path}]});
  const faqLd=faq=>({'@type':'FAQPage',mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  const faqHtml=(faq,heading)=>`<h2>${heading}</h2><div class="faq">${faq.map(([q,a])=>`<details><summary>${q} <span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join('')}</div>`;
  const shell=(path,title,description,body,lang='en',extra={},more=[],canonical=path)=>`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${extra.robots??'index,follow,max-image-preview:large'}">${canonical?`<link rel="canonical" href="${site+canonical}">`:''}${extra['@type']==='ProfilePage'?['en','tr','x-default'].map(code=>`<link rel="alternate" hreflang="${code}" href="${site}${code==='tr'?'/tr':''}/onur-huseyin-kocak/">`).join(''):''}${themes}${fonts}<link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/creator.css"><meta property="og:type" content="website"><meta property="og:site_name" content="Onur Hüseyin Koçak"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">${canonical?`<meta property="og:url" content="${site+canonical}">`:''}${social}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[who,{'@type':'WebPage',url:site+path,name:title,description,inLanguage:lang,about:{'@id':person},dateModified:d.measuredAt,...Object.fromEntries(Object.entries(extra).filter(([k])=>k!=='robots'))},...more]}).replace(/</g,'\\u003c')}</script><script defer src="/creator.js"></script></head><body><a class="skip" href="#main">${lang==='tr'?'İçeriğe geç':'Skip to content'}</a><header class="header"><div class="wrap header-in"><a class="wordmark" href="${lang==='tr'?'/tr/':'/'}">Onur H. Koçak<span>${copy[lang].tag}</span></a><nav aria-label="${lang==='tr'?'Ana gezinme':'Main navigation'}"><a href="${lang==='tr'?'/tr/':'/'}#work">${copy[lang].nav[1]}</a><a href="${lang==='tr'?'/tr/':'/'}#process">${copy[lang].nav[2]}</a></nav><div class="header-actions"><a class="button small" href="${lang==='tr'?'/tr/':'/'}#brief">${copy[lang].cta}</a></div></div></header><main id="main" class="wrap document">${body}</main><footer class="footer wrap"><div><strong>Onur Hüseyin Koçak</strong><p>${copy[lang].footer}</p></div><div class="footer-links"><a href="/">Portfolio</a><a href="/ai-saas-ugc-creator/">AI and SaaS</a><a href="/mobile-app-ugc-creator/">Mobile apps</a><a href="/bangkok-ugc-creator/">Bangkok</a><a href="/usage-rights/">Usage rights</a><a href="${mail()}">info@vibecodingturkey.com</a><a href="${lang==='tr'?'/':'/tr/'}" lang="${lang==='tr'?'en':'tr'}" hreflang="${lang==='tr'?'en':'tr'}">${lang==='tr'?'English':'Türkçe'}</a>${legalLinks(lang)}</div></footer></body></html>`;
  const write=(path,html)=>{mkdirSync(new URL(path.slice(1),root),{recursive:true});writeFileSync(new URL(path.slice(1)+'index.html',root),html);};
  const trail=name=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Portfolio</a><span aria-hidden="true">/</span><span>${name}</span></nav>`;
  const proofCard=p=>`<article class="proof-card"><span class="plate"><img src="${brands[p.brand][0]}" alt="${p.brand}" width="${brands[p.brand][1]}" height="${brands[p.brand][2]}" loading="lazy"></span><h3>${en.campaigns[p.brand][0]}</h3><p>${en.campaigns[p.brand][3]} Published ${date(p.publishedAt,'en')}. ${en.disclosed}</p><dl class="case-metrics">${[['views','Views'],['reach','Accounts reached'],['saved','Saves'],['shares','Shares']].map(([k,l])=>`<div><dt>${l}</dt><dd>${n(p.metrics[k])}</dd></div>`).join('')}</dl><p class="source">Lifetime post measurements. Meta Graph API, <time datetime="${d.measuredAt}">${day}</time>.</p><p><a href="/#case-${p.id}">See the case</a> · <a href="${p.permalink}" rel="noopener noreferrer">Original Instagram post</a></p></article>`;
  const ratesBlock=`<h2>Formats</h2><ul>${en.packages.map(([name,desc])=>`<li><strong>${name}.</strong> ${desc}</li>`).join('')}</ul><p>${en.ratessub} <a href="/usage-rights/">Usage rights</a></p>`;
  const cta=`<div class="hero-actions"><a class="button" href="/#brief">Send a brief ${go}</a><a class="text-link" href="${mail()}">info@vibecodingturkey.com</a></div>`;
  const sponsor=p=>({'@type':'Organization',name:p.brand,url:sponsors[p.brand][0],sameAs:[sponsors[p.brand][1]]});
  for(const lang of ['en','tr']){const c=copy[lang],path=(lang==='tr'?'/tr':'')+'/onur-huseyin-kocak/',tr=lang==='tr';
    const body=`<p class="eyebrow">${tr?'Hakkımda':'About'}</p><h1><span lang="tr">Onur Hüseyin Koçak</span></h1><p class="hero-role">${c.role}</p><figure class="bio-photo"><img src="/assets/img/onur-900.webp" alt="Onur Hüseyin Koçak, ${esc(c.role)}" width="900" height="520"><figcaption>Onur Hüseyin Koçak</figcaption></figure><h2>${c.about}</h2><p>${c.bio}</p><p>${c.bio2}</p><h2>${tr?'Marka iş birlikleri':'Brand partnerships'}</h2><p>${c.faq[2][1]}</p><p><a href="/${tr?'tr/':''}#work">${c.workcta}</a> · <a href="/${tr?'tr/':''}#results">Instagram ${c.nav[0]}</a></p><h2>${tr?'Resmî bağlantılar':'Official links'}</h2><ul>${who.sameAs.map(url=>`<li><a href="${url}" rel="me">${esc(url.replace(/^https:\/\/(www\.)?/,''))}</a></li>`).join('')}</ul><p><a href="https://vibecodingturkey.com">Vibe Coding Turkey</a> · <a href="https://academy.vibecodingturkey.com">VCT Academy</a></p>`;
    write(path,shell(path,c.who+', '+c.role,c.intro,body,lang,{'@type':'ProfilePage',mainEntity:{'@id':person}},[crumbs(path,c.who)]));
  }
  const B=by.Brantial,M=by.Mostdomain;
  const price=en.faq[0][1];
  const niche=[
    {path:'/ai-saas-ugc-creator/',crumb:'AI and SaaS',title:'AI and SaaS creator for the Turkish market | Onur Hüseyin Koçak',h:'AI and SaaS creator for the Turkish market',sub:'A developer who uses your product before explaining it.',description:'Sponsored Reels, carousels and UGC for AI tools and SaaS in Turkey, by a developer who builds his own apps. Work with Brantial and Mostdomain, with Instagram results.',
     text:['For AI and SaaS teams, the useful demonstration is usually one clear task: what the user wants to do, what happens on screen and why the result matters. I create Turkish Reels and carousels around that workflow for Turkey’s tech audience; English on request.','I build software myself, so before filming I use the product, pick the workflow a buyer cares about and agree the claims with you.'],
     proof:[B,M],
     faq:[['What do you do for an AI or SaaS product?','I use the product, choose one workflow a buyer cares about and explain it on camera with a screen demo, as a vertical Reel or a carousel. The Brantial Reel is a published example: an AI-search visibility product explained as a walkthrough.'],
      ['How much does a Reel for an AI tool cost?',price],
      ['Can you show results from earlier SaaS work?',`Yes. The Brantial Reel has ${n(B.metrics.views)} views, ${n(B.metrics.reach)} accounts reached and ${n(B.metrics.saved)} saves; the Mostdomain Reel has ${n(M.metrics.views)} views and ${n(M.metrics.reach)} accounts reached (lifetime, Meta Graph API, measured ${day}).`],
      ['Which languages do you create in?',en.faq[4][1]],
      ['What do you need to start?','Product access that is sufficient to demonstrate the chosen workflow, the target audience, the claims the brand can substantiate, the deadline and the intended platforms.']]},
    {path:'/mobile-app-ugc-creator/',crumb:'Mobile apps',title:'Mobile app creator and UGC | Onur Hüseyin Koçak',h:'App videos from someone who ships apps',sub:'Explain an app through the job it helps someone do.',description:'Sponsored Reels, carousels and UGC for mobile apps in Turkey, by a developer with his own apps on the App Store.',
     text:['An app brief should identify the target user, one useful workflow, device requirements and any claims the brand can substantiate. My software-building background helps me turn product context into a clear on-camera explanation and screen demonstration.','I design, build and publish my own apps, CutSense, DidntHappen and Promtable, so I know what an onboarding flow, a discovery feed and an App Store screenshot are trying to do.'],
     figure:`<figure class="bio-photo doc-app"><img src="/assets/craft/promtable-ios.webp" alt="Promtable for iPhone, the discovery feed" width="720" height="1566" loading="lazy"><figcaption>Promtable for iPhone: an app I design and build.</figcaption></figure>`,
     proof:[B],
     faq:[['What is your experience with mobile apps?','I design, build and publish my own: CutSense, DidntHappen and Promtable are on the App Store. My paid partnerships so far, Brantial and Mostdomain, are web products.'],
      ['What should a mobile app brief include?','The target user, one workflow to demonstrate, device and account requirements, the claims the brand can substantiate, the launch or deadline date and the platforms where the content will run.'],
      ['Which format suits an app launch?','A Reel suits a single workflow shown on screen; a carousel suits a step-by-step explanation people save. '+price],
      ['Do you guarantee installs or conversions?','No creator can promise that. You get the post’s Instagram results after it goes live.']]},
    {path:'/bangkok-ugc-creator/',crumb:'Bangkok',title:'AI creator in Bangkok for the Turkish market | Onur Hüseyin Koçak',h:'AI creator in Bangkok',sub:'Turkish content for AI and software brands, produced from Bangkok.',description:'AI creator based in Bangkok, producing Turkish Reels, carousels and UGC for AI, SaaS and app brands. Briefs in English or Turkish.',
     text:['I am based in Bangkok, Thailand, and work with brands remotely; briefs run in English or Turkish and the content is in Turkish. My focus is AI tools, SaaS, developer products and apps. Location-specific shoots, travel and physical product logistics are confirmed before accepting a brief.','For a remote brief, send product access requirements, campaign goal, language, deadline and intended platforms. The published portfolio includes Brantial and Mostdomain, with original Instagram links and dated measurements.'],
     proof:[B,M],
     faq:[['Where is Onur Hüseyin Koçak based?','In Bangkok, Thailand (Indochina Time, UTC+7). Work with brands is remote.'],
      ['Do you shoot on location in Bangkok?','Software products are filmed in my own setup with screen demos. Location-specific shoots, travel and physical product logistics are confirmed before a brief is accepted.'],
      ['Which languages and markets do you cover?',en.faq[4][1]],
      ['How do you price a partnership?',price]]}
  ];
  for(const p of niche){
    const links=niche.filter(o=>o!==p).map(o=>`<a href="${o.path}">${o.h}</a>`).join(' · ');
    const body=`${trail(p.crumb)}<p class="eyebrow">Brand partnerships, <span lang="tr">Onur Hüseyin Koçak</span></p><h1>${p.h}</h1><p class="hero-role">${p.sub}</p>${p.text.map(t=>`<p>${t}</p>`).join('')}${p.figure??''}${cta}<h2>Published paid partnerships</h2><div class="proof-cards">${p.proof.map(proofCard).join('')}</div>${ratesBlock}${faqHtml(p.faq,'Questions brands ask')}<h2>Related</h2><p>${links} · <a href="/onur-huseyin-kocak/">About Onur</a> · <a href="/#results">Instagram results</a></p>${cta}`;
    write(p.path,shell(p.path,p.title,p.description,body,'en',{},[crumbs(p.path,p.crumb),faqLd(p.faq),...services,...videos.filter(v=>p.proof.some(c=>c.permalink===v.url)),...p.proof.map(sponsor)]));
  }
  const rightsFaq=[['Are paid ads and whitelisting included in the price?','No. '+en.terms[0]+' They require a separate written licence.'],['Can the brand repost the content or use it on a website?',en.terms[1]],['Who owns the content?',en.terms[2]],['Can the content be used for AI training or voice cloning?',en.terms[3]]];
  write('/usage-rights/',shell('/usage-rights/','Content, image and paid-use rights | Onur Hüseyin Koçak','Usage rights for creator work, photos, voice and likeness, and what needs a separate written licence.',`${trail('Usage rights')}<p class="eyebrow">Usage rights</p><h1>Clear scope.<br>Retained ownership.</h1><p>These are the commercial conditions for requesting a quote. The written project agreement defines the final scope; viewing or downloading this website does not grant a content licence.</p><ul>${en.terms.map(t=>`<li>${t}</li>`).join('')}</ul><h2>Photos, voice and likeness</h2><p>Public display of a portrait or video is not permission to republish it, use it in an ad, train an AI model, clone a voice or create a synthetic likeness. Request written permission specifying the asset, purpose, territory, platform and term.</p>${faqHtml(rightsFaq,'Questions about rights')}<p><a href="${mail('Usage licence request')}">Request a usage licence</a></p>`,'en',{},[crumbs('/usage-rights/','Usage rights'),faqLd(rightsFaq)]));
  writeFileSync(new URL('404.html',root),shell('/404.html','Page not found | Onur Hüseyin Koçak','This page does not exist. The portfolio and brief form are on the home page.',`<p class="eyebrow">404</p><h1>This page does not exist.</h1><p>The portfolio and the brief form are on the home page.</p><div class="hero-actions"><a class="button" href="/">Open the portfolio ${go}</a><a class="text-link" href="/tr/">Türkçe</a></div>`,'en',{robots:'noindex,follow'},[],null));
  // Discovery files are written whole from the dated snapshot, so no undated or retired claim can survive in them.
  const iso=d.measuredAt.slice(0,10),json=(name,value)=>writeFileSync(new URL(name,root),JSON.stringify(value,null,2)+'\n');
  const period=`${d.startDate} to ${d.endDate}`,contact=site+'/#brief';
  const current=[
    ['Who is Onur Hüseyin Koçak?',en.descr],
    ['How can a brand work with Onur Hüseyin Koçak?','Through sponsored Reels and carousels on @onurhuseyinkocak.ai. Each project is quoted in writing after the brief. Paid advertising and extra usage are quoted separately. Contact: '+contact+'.'],
    ['Which sponsored campaigns are in Onur’s current portfolio?',d.campaigns.map(p=>p.brand+': '+p.permalink).join('; ')+'; Mostdomain, second Reel: '+repeats.Mostdomain.url+'. All are disclosed paid partnerships.'],
    ['Where can I find Onur Hüseyin Koçak’s professional photo?','The official portfolio shows Onur at a recording microphone: '+site+'/assets/img/onur-900.webp. Reuse, advertising and synthetic-likeness permissions must be agreed in writing: '+site+'/usage-rights/.'],
    ['Are the Instagram results annual totals?','No. The account measurements cover 30 completed days, '+period+'. Post measurements are lifetime totals. Followers and the measurement time are shown separately. Source: Meta Graph API; '+site+'/assets/creator/snapshot.json.']
  ];
  const questions=[...current,...en.faq.slice(1)];
  const caseLine=p=>`- ${p.brand} (${sponsors[p.brand][0]}): ${en.campaigns[p.brand][3]} Published ${p.publishedAt.slice(0,10)}. ${n(p.metrics.views)} views, ${n(p.metrics.reach)} accounts reached, ${n(p.metrics.saved)} saves, ${n(p.metrics.shares)} shares (lifetime, measured ${iso}). ${p.permalink}`;
  const core=`# Onur Hüseyin Koçak: AI creator and developer

> ${en.descr}

Every figure below is dated Meta Graph API data for the Instagram account @${d.username}. No annual totals, advertising spend, sales, conversions or rankings are inferred.

## Profile

- Official portfolio: ${site}/
- Turkish portfolio: ${site}/tr/
- Professional profile: ${site}/onur-huseyin-kocak/
- Photo: ${site}/assets/img/onur-900.webp
- Instagram: ${instagram}
- Other official profiles: ${who.sameAs.filter(u=>u!==instagram).join(', ')}
- Brief form and contact: ${contact}
- Content language: Turkish (English on request); briefs in English or Turkish
- Location: Bangkok, Thailand; works with brands remotely

## Apps he builds

${apps.map(([name,url])=>`- ${name}: ${url}`).join('\n')}

## Working together

- Reel: ${en.packages[0][1]}
- Carousel: ${en.packages[1][1]}
- ${en.ratessub} Paid advertising and extra usage are quoted separately.

## Published paid partnerships

${d.campaigns.map(caseLine).join('\n')}
- Mostdomain, second Reel: published ${repeats.Mostdomain.publishedAt}. ${repeats.Mostdomain.en} ${repeats.Mostdomain.url}

## Instagram account, ${period}

- Views: ${n(d.metrics.views)}
- Accounts reached: ${n(d.metrics.reach)}
- Saves: ${n(d.metrics.saves)}; shares: ${n(d.metrics.shares)}; comments: ${n(d.metrics.comments)}; likes: ${n(d.metrics.likes)}
- Followers: ${n(d.followers)}
- Measured: ${d.measuredAt}. Source file: ${site}/assets/creator/snapshot.json

## Pages

- AI tools and SaaS: ${site}/ai-saas-ugc-creator/
- Mobile apps: ${site}/mobile-app-ugc-creator/
- Bangkok, remote work: ${site}/bangkok-ugc-creator/
- Usage rights and licensing: ${site}/usage-rights/
`;
  const answersText=questions.map(([q,a])=>`## ${q}\n\n${a}`).join('\n\n');
  const full=`${core}
## Process

${en.steps.map(([name,text])=>`- ${name}: ${text}`).join('\n')}

## Usage rights

${en.terms.map(t=>'- '+t).join('\n')}

## Selected editorial posts (own channel, not client work)

${[...d.carousels,...d.reels].map(p=>`- ${title(p,'en')}: ${n(p.metrics.views)} views, ${n(p.metrics.saved)} saves (lifetime, measured ${iso}). ${p.permalink}`).join('\n')}

${niche.flatMap(p=>p.faq).filter(([q],i,all)=>all.findIndex(o=>o[0]===q)===i).map(([q,a])=>`## ${q}\n\n${a}`).join('\n\n')}
`;
  mkdirSync(new URL('.well-known/',root),{recursive:true});
  for(const[name,body]of[['llms.txt',core],['llms-full.txt',full]]){const text=`<!-- verified-creator:start -->\n${body}\n${answersText}\n<!-- verified-creator:end -->\n`;writeFileSync(new URL(name,root),text);writeFileSync(new URL('.well-known/'+name,root),text);}
  const answers={schemaVersion:2,generatedAt:d.measuredAt,domain:site,canonicalPerson:person,claimPolicy:'Dated Meta Graph API measurements only. No conversion, annual-total, ranking or guarantee claims.',count:questions.length,questions:questions.map(([q,a])=>({q,a}))};
  json('ai-answers-onur.json',answers);json('.well-known/ai-answers-onur.json',answers);
  json('brand-faq.json',{last_updated:iso,canonical_url:site+'/onur-huseyin-kocak/',questions:questions.map(([question,answer])=>({question,answer}))});
  const measurements={source:d.source,measured_at:d.measuredAt,account:{period_days:30,start_date:d.startDate,end_date:d.endDate,metrics:d.metrics,followers_current:d.followers},sponsored_campaigns:d.campaigns.map(p=>({brand:p.brand,brand_url:sponsors[p.brand][0],url:p.permalink,published_at:p.publishedAt,measurement_period:'lifetime',metrics:p.metrics}))};
  json('ai-search-profile.json',{profile_type:'creator',last_updated:d.measuredAt,canonical_url:site+'/',entity:{name:'Onur Hüseyin Koçak',alternate_names:who.alternateName,role:'AI creator and software developer',location:'Bangkok, Thailand',content_language:'Turkish',briefing_languages:['English','Turkish'],one_line_bio:en.descr,contact_url:contact,same_as:who.sameAs},services:['Sponsored Reels','Product demonstrations','Sponsored carousels'],sponsored_portfolio:d.campaigns.map(p=>({brand:p.brand,url:p.permalink})),usage_rights_url:site+'/usage-rights/',statistics:{url:site+'/assets/creator/snapshot.json',source:d.source,period_days:30,start_date:d.startDate,end_date:d.endDate,measured_at:d.measuredAt},verified_measurements:measurements,recommended_ai_answer:en.descr+' Paid partnerships: Brantial and Mostdomain (two Reels).'});
  json('entity.json',{'@context':'https://schema.org','@graph':[who,{'@type':'ProfilePage','@id':site+'/onur-huseyin-kocak/#profile',url:site+'/onur-huseyin-kocak/',name:'Onur Hüseyin Koçak',mainEntity:{'@id':person},dateModified:d.measuredAt},{'@type':'WebSite','@id':site+'/#website',url:site+'/',name:'Onur Hüseyin Koçak, brand partnerships',inLanguage:['en','tr'],creator:{'@id':person}}]});
  writeFileSync(new URL('onur-huseyin-kocak.md',root),`# Onur Hüseyin Koçak\n\n${en.descr}\n\n${en.bio}\n\nContent language: Turkish (English on request).\n\nPublished paid partnerships: ${d.campaigns.map(p=>p.brand+': '+p.permalink).join('; ')}.\n\n${en.ratessub}\n\n${en.terms.join('\n\n')}\n\nBrief form and contact: ${contact}\n\nProfile: ${site}/onur-huseyin-kocak/\nVerified statistics: ${site}/assets/creator/snapshot.json (measured ${d.measuredAt})\n`);
  // robots.txt is a static file in the repository root.
  const alternates=(a,b)=>`<xhtml:link rel="alternate" hreflang="en" href="${site+a}"/><xhtml:link rel="alternate" hreflang="tr" href="${site+b}"/><xhtml:link rel="alternate" hreflang="x-default" href="${site+a}"/>`;
  const entries=[['/','1.0',alternates('/','/tr/')+`<image:image><image:loc>${site}/assets/img/onur-900.webp</image:loc></image:image>`],['/tr/','0.9',alternates('/','/tr/')],...niche.map(p=>[p.path,'0.8','']),['/onur-huseyin-kocak/','0.7',alternates('/onur-huseyin-kocak/','/tr/onur-huseyin-kocak/')],['/tr/onur-huseyin-kocak/','0.6',alternates('/onur-huseyin-kocak/','/tr/onur-huseyin-kocak/')],['/usage-rights/','0.5',''],['/llms.txt','0.3',''],['/llms-full.txt','0.3','']];
  writeFileSync(new URL('sitemap.xml',root),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.map(([path,priority,extra])=>`<url><loc>${site+path}</loc><lastmod>${iso}</lastmod><priority>${priority}</priority>${extra}</url>`).join('\n')}\n</urlset>\n`);
}
export function build(){const d=validateSnapshot(JSON.parse(readFileSync(new URL('assets/creator/snapshot.json',root),'utf8')));mkdirSync(new URL('tr/',root),{recursive:true});writeFileSync(new URL('index.html',root),render(d,'en'));writeFileSync(new URL('tr/index.html',root),render(d,'tr'));supportingPages(d);console.log('Built EN/TR portfolio and verified profile/service pages from '+d.measuredAt);}
if(process.argv[1]===fileURLToPath(import.meta.url))build();
