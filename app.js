// Live, payment-free marketplace behavior.
var liveUser = null, liveConversation = null, liveChannel = null, liveProfiles = {};
var DEMO_GIGS = [
  { id:'demo-gig-1', title:'Markanız için modern logo ve görsel kimlik tasarımı', cat:'Grafik & Tasarım', name:'Deniz A. · Demo', cover:'photo-1558655146-9f40138edfeb', avatar:47, description:'Markanızın karakterini yansıtan logo, renk paleti ve temel görsel kullanım önerileri. Bu, platformu tanıtmak için hazırlanmış örnek hizmet ilanıdır.', demo:true },
  { id:'demo-gig-2', title:'İşletmeniz için mobil uyumlu web sitesi hazırlıyorum', cat:'Yazılım & Teknoloji', name:'Mert K. · Demo', cover:'photo-1498050108023-c5249f4df085', avatar:12, description:'Küçük işletmeler için mobil uyumlu, hızlı ve kolay yönetilebilir web sitesi tasarımı. Kapsam ve teslim planı görüşülerek belirlenir. Demo örneğidir.', demo:true },
  { id:'demo-gig-3', title:'Sosyal medya hesabınız için içerik ve paylaşım planı', cat:'Dijital Pazarlama', name:'Ece Y. · Demo', cover:'photo-1460925895917-afdab827c52f', avatar:32, description:'Marka hedeflerinize uygun aylık içerik fikirleri, paylaşım takvimi ve iletişim dili önerileri. Bu demo örnek hizmettir.', demo:true },
  { id:'demo-gig-4', title:'Tanıtım videonuz için kurgu, altyazı ve renk düzenleme', cat:'Video & Animasyon', name:'Arda T. · Demo', cover:'photo-1574717024653-61fd2cf4d44d', avatar:11, description:'Kısa tanıtım videolarında kurgu, altyazı ve temel renk düzenleme desteği. Örnek hizmet ilanı; gerçek kullanıcı teklifi değildir.', demo:true },
  { id:'demo-gig-5', title:'İngilizce ürün ve web sitesi metinlerinizi Türkçeye uyarlıyorum', cat:'Yazı & Çeviri', name:'Selin D. · Demo', cover:'photo-1455390582262-044cdead277a', avatar:5, description:'Ürün sayfası ve web metinleri için akıcı Türkçe çeviri ve yerelleştirme. Demo amaçlı oluşturulmuştur.', demo:true },
  { id:'demo-gig-6', title:'İç mekânınız için konsept ve 3B görselleştirme', cat:'Mimarlık & Tasarım', name:'Can E. · Demo', cover:'photo-1487958449943-2429e8be8625', avatar:22, description:'Yaşam veya çalışma alanları için ilk konsept önerileri ve 3B görselleştirme. Bu, örnek hizmet ilanıdır.', demo:true },
  { id:'demo-gig-7', title:'Sunum dosyanızı etkileyici bir iş sunumuna dönüştürüyorum', cat:'Grafik & Tasarım', name:'Demo uzman 07', cover:'photo-1556761175-b413da4baf72', avatar:9, description:'Yatırımcı, satış ve şirket içi sunumlar için marka dilinize uygun slayt tasarımı ve düzenleme. Örnek hizmettir.', demo:true },
  { id:'demo-gig-8', title:'Yerel işletmeniz için dijital büyüme yol haritası hazırlıyorum', cat:'İş & Danışmanlık', name:'Demo uzman 08', cover:'photo-1454165804606-c3d57bc86b40', avatar:18, description:'Hedeflerinizi ve mevcut durumunuzu inceleyip uygulanabilir bir dijital büyüme planı oluşturma. Demo örneğidir.', demo:true },
  { id:'demo-gig-9', title:'Podcast kaydınızı temizleyip yayına hazır hale getiriyorum', cat:'Müzik & Ses', name:'Demo uzman 09', cover:'photo-1511379938547-c1f69419868d', avatar:24, description:'Podcast kayıtlarında temel ses temizliği, seviye dengeleme ve giriş-çıkış düzenlemesi. Örnek hizmettir.', demo:true },
  { id:'demo-gig-10', title:'İngilizce için kişiye özel çevrim içi ders planı', cat:'Eğitim', name:'Demo uzman 10', cover:'photo-1503676260728-1c00da094a0b', avatar:31, description:'Hedefinize ve seviyenize göre hazırlanmış, takip edilebilir bir İngilizce çalışma ve ders planı. Demo ilanıdır.', demo:true },
  { id:'demo-gig-11', title:'E-ticaret ürünleriniz için açıklama ve kategori metinleri', cat:'Yazı & Çeviri', name:'Demo uzman 11', cover:'photo-1455390582262-044cdead277a', avatar:41, description:'Ürün özelliklerini anlaşılır biçimde anlatan, mağazanızın tonuna uygun ürün açıklaması yazımı. Örnek hizmettir.', demo:true },
  { id:'demo-gig-12', title:'Mobil uygulamanız için sade arayüz tasarımı', cat:'Yazılım & Teknoloji', name:'Demo uzman 12', cover:'photo-1559028012-481c04fa702d', avatar:53, description:'Mobil uygulama akışları için kullanıcı odaklı ekran tasarımı ve temel prototip. Bu bir demo hizmet ilanıdır.', demo:true }
];
var DEMO_REQUESTS = [
  { id:'demo-request-1', title:'Butik kahve markamız için logo ve görsel kimlik arıyoruz', desc:'Yeni açacağımız kahve dükkânı için özgün logo, renk paleti ve paket üzerinde kullanılabilecek temel görseller konusunda destek arıyoruz. Önce örnek çalışmalarınızı ve yaklaşımınızı paylaşmanızı rica ederiz.', cat:'Grafik & Tasarım', owner_name:'Demo alıcı 01', time:'Örnek ilan', demo:true },
  { id:'demo-request-2', title:'Randevu alabilen bir kuaför salonu web sitesi', desc:'Hizmetlerimizi ve ekibimizi tanıtan, mobilde iyi çalışan ve müşterilerin randevu talebi bırakabileceği sade bir web sitesi istiyoruz. Kapsamı birlikte netleştirebiliriz.', cat:'Yazılım & Teknoloji', owner_name:'Demo alıcı 02', time:'Örnek ilan', demo:true },
  { id:'demo-request-3', title:'Instagram hesabımız için aylık içerik planı', desc:'Küçük bir yerel markayız. Haftalık paylaşım fikirleri, kısa metinler ve tutarlı bir görsel dil oluşturmak için uzman arıyoruz.', cat:'Dijital Pazarlama', owner_name:'Demo alıcı 03', time:'Örnek ilan', demo:true },
  { id:'demo-request-4', title:'Ürün tanıtım videomuzun kurgulanması ve altyazı eklenmesi', desc:'Yaklaşık bir dakikalık ürün tanıtım videosu için kurgu, altyazı ve temel renk düzenlemesi konusunda destek arıyoruz.', cat:'Video & Animasyon', owner_name:'Demo alıcı 04', time:'Örnek ilan', demo:true },
  { id:'demo-request-5', title:'Ürün kataloğumuz için fotoğraf düzenleme desteği', desc:'Küçük e-ticaret kataloğumuzdaki ürün fotoğraflarının ışık ve arka plan düzenlemelerini yaptırmak istiyoruz. Örnek düzenlemeleri paylaşabilirsiniz.', cat:'Fotoğraf', owner_name:'Demo alıcı 05', time:'Örnek ilan', demo:true },
  { id:'demo-request-6', title:'İngilizce ürün açıklamalarını Türkçeye uyarlama', desc:'Yeni açılacak mağazamızda kullanacağımız ürün açıklamalarını doğal, anlaşılır Türkçeyle yeniden yazacak bir çevirmen arıyoruz.', cat:'Yazı & Çeviri', owner_name:'Demo alıcı 06', time:'Örnek ilan', demo:true },
  { id:'demo-request-7', title:'Yeni ürünümüz için kısa ve anlaşılır bir yatırımcı sunumu', desc:'Projemizi potansiyel iş ortaklarına anlatmak için mevcut metin ve verilerimizi düzenli, okunaklı bir sunum dosyasına dönüştürmek istiyoruz.', cat:'Grafik & Tasarım', owner_name:'Demo alıcı 07', time:'Örnek ilan', demo:true },
  { id:'demo-request-8', title:'Küçük işletmemizin dijital pazarlama planını gözden geçirme', desc:'Yerel müşterilere ulaşmak için kullandığımız kanalları değerlendirecek ve öncelikli iyileştirme adımlarını önerecek bir danışman arıyoruz.', cat:'İş & Danışmanlık', owner_name:'Demo alıcı 08', time:'Örnek ilan', demo:true },
  { id:'demo-request-9', title:'Podcastimizin ses kayıtlarını düzenleyecek uzman arıyoruz', desc:'Haftalık programımızın sesini temizlemek, konuşmacı seviyelerini dengelemek ve bölümlere kısa bir giriş eklemek istiyoruz.', cat:'Müzik & Ses', owner_name:'Demo alıcı 09', time:'Örnek ilan', demo:true },
  { id:'demo-request-10', title:'Lise öğrencisi için matematik çalışma planı ve çevrim içi ders', desc:'Konuları tekrar etmek ve soru çözümünü düzenli hale getirmek için öğrencinin seviyesine uygun bir ders planı hazırlatmak istiyoruz.', cat:'Eğitim', owner_name:'Demo alıcı 10', time:'Örnek ilan', demo:true },
  { id:'demo-request-11', title:'Yeni açacağımız butik için iç mekân konsept önerisi', desc:'Küçük mağazamızın alanını verimli kullanmak için renk, yerleşim ve aydınlatma önerileri içeren bir konsept çalışması arıyoruz.', cat:'Mimarlık & Tasarım', owner_name:'Demo alıcı 11', time:'Örnek ilan', demo:true },
  { id:'demo-request-12', title:'Uygulamamızın mobil ekranları için arayüz tasarımı', desc:'Bir mobil uygulamanın temel ekran ve kullanıcı akışlarını tasarlayacak, kararların gerekçesini de kısaca paylaşabilecek tasarımcı arıyoruz.', cat:'Yazılım & Teknoloji', owner_name:'Demo alıcı 12', time:'Örnek ilan', demo:true }
];
gigs = DEMO_GIGS.slice(); requests = DEMO_REQUESTS.slice(); orders = []; activeGig = null; chatPerson = '';

function appSafe(value) { return escapeHtml(String(value == null ? '' : value)); }
function needUser() {
  if (liveUser) return true;
  showModal('login');
  toast('Devam etmek için giriş yapmalısın.');
  return false;
}
function avatarNumber(id) {
  var value = String(id || 'uret'), n = 0;
  for (var i = 0; i < value.length; i++) n = (n + value.charCodeAt(i)) % 70;
  return n + 1;
}

async function loadAccount() {
  if (!supabaseClient) return;
  var session = await supabaseClient.auth.getSession();
  liveUser = session.data.session ? session.data.session.user : null;
  var login = document.getElementById('navLogin'), signup = document.getElementById('navSignup');
  if (login) {
    login.textContent = liveUser ? 'Kontrol paneli' : 'Giriş yap';
    login.onclick = liveUser ? function () { go('dashboard'); } : function () { showModal('login'); };
  }
  if (signup) {
    signup.textContent = liveUser ? 'Çıkış yap' : 'Üye ol';
    signup.onclick = liveUser ? async function () {
      await supabaseClient.auth.signOut(); liveUser = null; liveConversation = null;
      await loadAccount(); toast('Oturum kapatıldı.'); go('home');
    } : function () { showModal('signup'); };
  }
  if (!liveUser) return;
  var profile = await supabaseClient.from('profiles').select('*').eq('id', liveUser.id).maybeSingle();
  if (profile.error) { console.error(profile.error); return; }
  if (profile.data) {
    liveProfiles[liveUser.id] = profile.data;
    document.getElementById('profileName').textContent = profile.data.display_name || liveUser.email;
    document.getElementById('profileTitle').textContent = profile.data.headline || 'Freelancer';
    document.getElementById('profileBio').textContent = profile.data.bio || 'Profil açıklamanı ekle.';
  }
}

async function authSubmit(kind) {
  if (!supabaseClient) { toast('Supabase bağlantısı ayarlı değil.'); return; }
  var email = (document.getElementById('authEmail').value || '').trim();
  var password = document.getElementById('authPassword').value || '';
  if (!email || !password) { toast('E-posta ve şifreni doldur.'); return; }
  var result;
  if (kind === 'signup') {
    var first = (document.getElementById('signupFirst').value || '').trim();
    var last = (document.getElementById('signupLast').value || '').trim();
    if (!first || !last) { toast('Adını ve soyadını yaz.'); return; }
    result = await supabaseClient.auth.signUp({ email: email, password: password,
      options: { data: { account_type: document.getElementById('authRole').value, first_name: first, last_name: last } } });
  } else result = await supabaseClient.auth.signInWithPassword({ email: email, password: password });
  if (result.error) { toast(result.error.message); return; }
  if (kind === 'signup' && !result.data.session) {
    toast('E-postana doğrulama bağlantısı gönderdik.'); closeModal(); return;
  }
  await loadAccount(); closeModal(); toast('Hesabına hoş geldin.'); go('dashboard');
}

async function saveProfile() {
  if (!needUser()) return;
  var values = {
    display_name: document.getElementById('editName').value.trim(),
    headline: document.getElementById('editTitle').value.trim(),
    bio: document.getElementById('editBio').value.trim(),
    updated_at: new Date().toISOString()
  };
  var result = await supabaseClient.from('profiles').update(values).eq('id', liveUser.id);
  if (result.error) { toast('Profil kaydedilemedi: ' + result.error.message); return; }
  closeModal(); await loadAccount(); toast('Profilin güncellendi.');
}

function card(g) {
  return '<article class="card" onclick="openGig(' + JSON.stringify(g.id) + ')"><div class="thumb" style="background-image:url(\'' +
    img(g.cover || 'photo-1521737711867-e3b97375f902', 600) + '\')"><button class="heart" onclick="event.stopPropagation();toggleSave(' +
    JSON.stringify(g.id) + ',this)">' + (saved.includes(g.id) ? '♥' : '♡') +
    '</button>' + (g.demo ? '<span class="demoimagebadge">DEMO · ÖRNEK HİZMET</span>' : '') + '</div><div class="cardbody"><div class="seller"><img src="https://i.pravatar.cc/80?img=' + (g.avatar || 12) +
    '"><small>' + appSafe(g.name || 'Freelancer') + '</small></div><h3>' + appSafe(g.title) +
    '</h3><div class="rating">' + appSafe(g.cat || 'Hizmet') +
    '</div><div class="price"><span>İş kapsamını konuş</span><b>Ödeme yok</b></div></div></article>';
}
function renderFeatured() {
  var host = document.getElementById('featured');
  if (host) host.innerHTML = gigs.slice(0, 4).map(card).join('') || '<div class="empty">İlk hizmeti sen yayınla.</div>';
}
function renderCards() {
  var query = (document.getElementById('dirSearch').value || '').toLocaleLowerCase('tr');
  var rows = gigs.filter(function (g) { return (g.title + ' ' + g.cat + ' ' + g.name).toLocaleLowerCase('tr').includes(query); });
  var host = document.getElementById('directoryCards');
  host.innerHTML = rows.length ? rows.map(card).join('') : '<div class="empty">Henüz hizmet yok. Giriş yapıp ilk hizmeti yayınlayabilirsin.</div>';
  document.getElementById('resultCount').textContent = rows.length + ' hizmet listeleniyor';
}

async function loadMarketplaceData() {
  if (!supabaseClient) { gigs = DEMO_GIGS.slice(); requests = DEMO_REQUESTS.slice(); renderFeatured(); renderCards(); renderRequests(); return; }
  var serviceResult = await supabaseClient.from('services').select('*').eq('status', 'active').order('created_at', { ascending: false });
  var requestResult = await supabaseClient.from('work_requests').select('*').eq('status', 'open').order('created_at', { ascending: false });
  if (serviceResult.error || requestResult.error) {
    var error = serviceResult.error || requestResult.error;
    console.error(error); gigs = DEMO_GIGS.slice(); requests = DEMO_REQUESTS.slice();
    renderFeatured(); renderCards(); renderRequests(); toast('Şimdilik örnek ilanları gösteriyoruz.'); return;
  }
  var ids = Array.from(new Set(serviceResult.data.map(function (x) { return x.seller_id; }).concat(requestResult.data.map(function (x) { return x.buyer_id; }))));
  liveProfiles = {};
  if (liveUser) {
    var me = await supabaseClient.from('profiles').select('*').eq('id', liveUser.id).maybeSingle();
    if (me.data) liveProfiles[liveUser.id] = me.data;
  }
  if (ids.length) {
    var profiles = await supabaseClient.from('profiles').select('id,display_name,headline').in('id', ids);
    if (!profiles.error) profiles.data.forEach(function (p) { liveProfiles[p.id] = p; });
  }
  gigs = serviceResult.data.map(function (x) {
    var p = liveProfiles[x.seller_id] || {};
    return { id: x.id, title: x.title, description: x.description, cat: x.category, seller_id: x.seller_id,
      name: p.display_name || 'Freelancer', cover: 'photo-1521737711867-e3b97375f902', avatar: avatarNumber(x.seller_id), tag: p.headline || x.category };
  }).concat(DEMO_GIGS);
  requests = requestResult.data.map(function (x) {
    return { id: x.id, title: x.title, desc: x.description, cat: x.category, buyer_id: x.buyer_id,
      owner_name: liveProfiles[x.buyer_id] ? liveProfiles[x.buyer_id].display_name : 'İş sahibi',
      time: new Date(x.created_at).toLocaleDateString('tr-TR') };
  }).concat(DEMO_REQUESTS);
  renderFeatured(); renderCards(); renderRequests();
}

function renderRequests() {
  var host = document.getElementById('requestList');
  if (!host) return;
  if (!requests.length) { host.innerHTML = '<div class="empty">Henüz açık iş ilanı yok. İlk ilanı sen yayınla.</div>'; return; }
  host.innerHTML = requests.map(function (r) {
    var own = liveUser && r.buyer_id === liveUser.id;
    var action = r.demo ? "toast('Bu bir örnek ilandır. Kendi teklifini göndermek için ücretsiz hesap oluşturabilirsin.')" : own ? 'viewOffers(' + JSON.stringify(r.id) + ')' : 'showModal(\'proposal\',' + JSON.stringify(r.id) + ')';
    return '<div style="padding:19px 5px;border-bottom:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap"><div style="flex:1;min-width:230px"><span class="pill">' +
      appSafe(r.cat) + '</span>' + (r.demo ? '<span class="demotext" style="margin-left:8px">DEMO İLAN</span>' : '') + '<h3 style="margin:10px 0 6px">' + appSafe(r.title) +
      '</h3><p style="color:#747b71;font-size:13px;margin:0;line-height:1.5">' + appSafe(r.desc) +
      '</p><small style="display:block;color:#898f87;margin-top:10px">' + (r.demo ? '<span class="demotext">DEMO ÖRNEĞİ</span> · ' : '') + appSafe(r.time) + ' · ' +
      appSafe(own ? 'Senin ilanının' : r.owner_name) + '</small></div><button class="btn ' + (own ? 'outline' : 'pale') +
      '" onclick="' + action + '">' + (own ? 'Teklifleri gör' : 'Teklif ver') + '</button></div></div>';
  }).join('');
}

async function publishRequest() {
  if (!needUser()) return;
  var title = document.getElementById('postTitle').value.trim(), description = document.getElementById('postDesc').value.trim();
  if (!title || !description) { toast('İş başlığını ve açıklamasını doldur.'); return; }
  var result = await supabaseClient.from('work_requests').insert({
    buyer_id: liveUser.id, title: title, description: description, category: document.getElementById('postCat').value
  }).select().single();
  if (result.error) { toast('İlan yayınlanamadı: ' + result.error.message); return; }
  closeModal(); toast('İş ilanı yayınlandı.'); await loadMarketplaceData(); go('requests');
}
async function publishGig() {
  if (!needUser()) return;
  var title = document.getElementById('gigTitle').value.trim(), description = document.getElementById('gigDesc').value.trim();
  if (!title || !description) { toast('Hizmet başlığını ve açıklamasını doldur.'); return; }
  var result = await supabaseClient.from('services').insert({
    seller_id: liveUser.id, title: title, description: description, category: document.getElementById('gigCat').value, price: null
  }).select().single();
  if (result.error) { toast('Hizmet yayınlanamadı. Veritabanı güncellemesini uyguladığından emin ol: ' + result.error.message); return; }
  closeModal(); toast('Hizmetin yayınlandı.'); await loadMarketplaceData(); go('services');
}
async function submitProposal(requestId) {
  if (!needUser()) return;
  var message = document.getElementById('proposalText').value.trim(), days = Number(document.getElementById('proposalDays').value);
  if (!message || !Number.isInteger(days) || days < 1 || days > 365) { toast('Teklif mesajını yaz ve 1–365 gün arasında teslim süresi gir.'); return; }
  var result = await supabaseClient.from('proposals').insert({
    request_id: requestId, freelancer_id: liveUser.id, message: message, price: null, delivery_days: days
  }).select().single();
  if (result.error) { toast('Teklif gönderilemedi. Veritabanı güncellemesi gerekebilir: ' + result.error.message); return; }
  closeModal(); toast('Teklif iş sahibine gönderildi.'); await loadMarketplaceData();
}

async function viewOffers(requestId) {
  if (!needUser()) return;
  var request = requests.find(function (x) { return x.id === requestId; });
  if (!request || request.buyer_id !== liveUser.id) { toast('Bu ilan sana ait değil.'); return; }
  var result = await supabaseClient.from('proposals').select('*').eq('request_id', requestId).order('created_at', { ascending: false });
  if (result.error) { toast('Teklifler alınamadı: ' + result.error.message); return; }
  var people = {};
  if (result.data.length) {
    var p = await supabaseClient.from('profiles').select('id,display_name,headline').in('id', result.data.map(function (x) { return x.freelancer_id; }));
    if (!p.error) p.data.forEach(function (x) { people[x.id] = x; });
  }
  document.getElementById('modalTitle').textContent = 'İlana gelen teklifler';
  document.getElementById('modalContent').innerHTML = result.data.length ? result.data.map(function (offer) {
    return '<div class="panel" style="margin-top:12px"><b>' + appSafe(people[offer.freelancer_id] ? people[offer.freelancer_id].display_name : 'Freelancer') +
      '</b><p style="font-size:13px;color:#666;line-height:1.6;margin:8px 0">' + appSafe(offer.message) +
      '</p><small class="pill">' + offer.delivery_days + ' gün içinde teslim · ' + appSafe(offer.status) + '</small>' +
      (offer.status === 'pending' ? '<button class="btn outline" style="display:block;margin-top:12px" onclick="openChatWith(' + JSON.stringify(offer.freelancer_id) + ',' + JSON.stringify(people[offer.freelancer_id] ? people[offer.freelancer_id].display_name : 'Freelancer') + ')">Sohbet et</button>' : '') +
      (offer.status === 'pending' ? '<button class="btn primary" style="display:block;margin-top:12px" onclick="acceptProposal(' + JSON.stringify(offer.id) + ')">Teklifi kabul et</button>' : '') + '</div>';
  }).join('') : '<div class="empty">Henüz teklif yok.</div>';
  document.getElementById('modalback').classList.add('open');
}
async function acceptProposal(id) {
  if (!needUser()) return;
  var result = await supabaseClient.rpc('accept_proposal', { p_proposal_id: id });
  if (result.error) { toast('Teklif kabul edilemedi. Veritabanı güncellemesini uygula: ' + result.error.message); return; }
  closeModal(); toast('Teklif kabul edildi. Sohbetten iş detaylarını netleştirin.');
  await loadMarketplaceData(); await loadOrders();
}

async function startCollaboration() {
  if (!needUser() || !activeGig) return;
  if (activeGig.seller_id === liveUser.id) { toast('Kendi hizmetin için iş başlatamazsın.'); return; }
  var result = await supabaseClient.rpc('create_service_order', { p_service_id: activeGig.id });
  if (result.error) { toast('İş başlatılamadı. Veritabanı güncellemesini uygula: ' + result.error.message); return; }
  closeModal(); toast('İş birliği başladı. Sohbetten detayları netleştirin.');
  await loadOrders(); await openChatWith(activeGig.seller_id, activeGig.name);
}
async function openGig(id) {
  activeGig = gigs.find(function (x) { return String(x.id) === String(id); });
  if (activeGig) showModal('gigDetail');
}
async function openChat(name) {
  if (!needUser()) return;
  var result = await supabaseClient.from('profiles').select('id,display_name').eq('display_name', name).limit(1).maybeSingle();
  if (result.error || !result.data) { toast('Kullanıcı profili bulunamadı.'); return; }
  await openChatWith(result.data.id, result.data.display_name);
}
async function openChatWith(otherId, name) {
  if (!needUser() || !otherId) return;
  if (otherId === liveUser.id) { toast('Kendinle sohbet başlatamazsın.'); return; }
  var ids = [liveUser.id, otherId].sort();
  var result = await supabaseClient.from('conversations').select('*').eq('participant_one', ids[0]).eq('participant_two', ids[1]).maybeSingle();
  var conversation = result.data;
  if (!conversation) {
    var created = await supabaseClient.from('conversations').insert({ participant_one: ids[0], participant_two: ids[1] }).select().single();
    if (created.error) { toast('Sohbet açılamadı: ' + created.error.message); return; }
    conversation = created.data;
  }
  liveConversation = conversation.id; chatPerson = name || 'Üye';
  await go('inbox');
}
async function renderChat() {
  var contactBox = document.getElementById('contacts'), body = document.getElementById('chatBody');
  if (!liveUser) { contactBox.innerHTML = '<div class="empty">Sohbetleri görmek için giriş yap.</div>'; body.innerHTML = ''; return; }
  var result = await supabaseClient.from('conversations').select('*')
    .or('participant_one.eq.' + liveUser.id + ',participant_two.eq.' + liveUser.id).order('created_at', { ascending: false });
  if (result.error) { contactBox.innerHTML = '<div class="empty">Sohbetler yüklenemedi.</div>'; return; }
  var rows = result.data || [], ids = rows.map(function (x) { return x.participant_one === liveUser.id ? x.participant_two : x.participant_one; }), people = {};
  if (ids.length) {
    var profiles = await supabaseClient.from('profiles').select('id,display_name').in('id', ids);
    if (!profiles.error) profiles.data.forEach(function (x) { people[x.id] = x; });
  }
  contactBox.innerHTML = rows.length ? rows.map(function (x) {
    var id = x.participant_one === liveUser.id ? x.participant_two : x.participant_one, person = people[id] || {};
    return '<div class="msgperson ' + (x.id === liveConversation ? 'active' : '') + '" onclick="selectConversation(' +
      JSON.stringify(x.id) + ',' + JSON.stringify(id) + ',' + JSON.stringify(person.display_name || 'Üye') + ')"><img src="https://i.pravatar.cc/80?img=' +
      avatarNumber(id) + '"><div><b>' + appSafe(person.display_name || 'Üye') + '</b><small>İş birliği sohbeti</small></div></div>';
  }).join('') : '<div class="empty">Henüz sohbet yok. Bir hizmetten mesaj başlatabilirsin.</div>';
  if (!liveConversation && rows.length) {
    liveConversation = rows[0].id;
    var firstId = rows[0].participant_one === liveUser.id ? rows[0].participant_two : rows[0].participant_one;
    chatPerson = people[firstId] ? people[firstId].display_name : 'Üye';
  }
  document.getElementById('chatTitle').textContent = chatPerson || 'Sohbet';
  if (!liveConversation) { body.innerHTML = '<div class="empty">Bir sohbet seç.</div>'; return; }
  var messages = await supabaseClient.from('messages').select('*').eq('conversation_id', liveConversation).order('created_at', { ascending: true });
  if (messages.error) { body.innerHTML = '<div class="empty">Mesajlar yüklenemedi.</div>'; return; }
  body.innerHTML = (messages.data || []).map(function (m) {
    return '<div class="bubble ' + (m.sender_id === liveUser.id ? 'mine' : '') + '">' + appSafe(m.body) + '</div>';
  }).join('') || '<div class="empty">Sohbeti bir mesaj göndererek başlat.</div>';
  body.scrollTop = body.scrollHeight;
  if (liveChannel) supabaseClient.removeChannel(liveChannel);
  liveChannel = supabaseClient.channel('chat-' + liveConversation).on('postgres_changes', {
    event: 'INSERT', schema: 'public', table: 'messages', filter: 'conversation_id=eq.' + liveConversation
  }, function () { renderChat(); }).subscribe();
}
async function selectConversation(id, otherId, name) { liveConversation = id; chatPerson = name; await renderChat(); }
async function sendMessage() {
  if (!needUser()) return;
  var input = document.getElementById('chatInput'), body = input.value.trim();
  if (!body) return;
  if (!liveConversation) { toast('Önce bir sohbet aç.'); return; }
  var result = await supabaseClient.from('messages').insert({ conversation_id: liveConversation, sender_id: liveUser.id, body: body });
  if (result.error) { toast('Mesaj gönderilemedi: ' + result.error.message); return; }
  input.value = ''; await renderChat();
}

async function loadOrders() {
  if (!supabaseClient || !liveUser) { orders = []; renderOrders(); return; }
  var result = await supabaseClient.from('orders').select('*')
    .or('buyer_id.eq.' + liveUser.id + ',freelancer_id.eq.' + liveUser.id).order('created_at', { ascending: false });
  if (result.error) { console.error(result.error); orders = []; renderOrders(); return; }
  var ids = [...new Set(result.data.map(function (x) { return x.buyer_id === liveUser.id ? x.freelancer_id : x.buyer_id; }))], people = {};
  if (ids.length) {
    var p = await supabaseClient.from('profiles').select('id,display_name').in('id', ids);
    if (!p.error) p.data.forEach(function (x) { people[x.id] = x; });
  }
  var orderIds = result.data.map(function (x) { return x.id; }), reviewed = new Set();
  if (orderIds.length) {
    var reviewResult = await supabaseClient.from('reviews').select('order_id').eq('author_id', liveUser.id).in('order_id', orderIds);
    if (!reviewResult.error) reviewResult.data.forEach(function (x) { reviewed.add(x.order_id); });
  }
  orders = result.data.map(function (x) {
    var other = x.buyer_id === liveUser.id ? x.freelancer_id : x.buyer_id;
    return { id: x.id, title: x.title, person: people[other] ? people[other].display_name : 'Üye',
      status: x.status, buyer_id: x.buyer_id, freelancer_id: x.freelancer_id, delivery_note: x.delivery_note || '',
      reviewed: reviewed.has(x.id), other_id: other };
  });
  renderOrders();
}
function renderOrders() {
  var html = orders.map(function (o) {
    var labels = { in_progress: 'Devam ediyor', delivered: 'Teslim edildi · onay bekliyor', completed: 'Tamamlandı', cancelled: 'İptal edildi' };
    var action = '';
    if (o.status === 'in_progress' && o.freelancer_id === (liveUser && liveUser.id))
      action = '<button class="btn pale" onclick="deliverOrder(' + JSON.stringify(o.id) + ')">İşi teslim et</button>';
    if (o.status === 'delivered' && o.buyer_id === (liveUser && liveUser.id))
      action = '<button class="btn primary" onclick="completeOrder(' + JSON.stringify(o.id) + ')">Teslimatı onayla</button>';
    if (o.status === 'completed' && liveUser && !o.reviewed)
      action = '<button class="btn pale" onclick="openReviewForm(' + JSON.stringify(o.id) + ')">Puan ver</button>';
    if (o.status === 'completed' && o.reviewed)
      action = '<span class="pill">Değerlendirildi</span>';
    return '<div style="display:flex;align-items:center;justify-content:space-between;padding:17px 4px;border-bottom:1px solid var(--line);gap:12px;flex-wrap:wrap"><div><b style="font-size:14px">' +
      appSafe(o.title) + '</b><small style="display:block;color:#858b83;margin-top:6px">' + appSafe(o.person) +
      '</small>' + (o.delivery_note ? '<small style="display:block;margin-top:8px">Teslim notu: ' + appSafe(o.delivery_note) + '</small>' : '') +
      '</div><span class="pill">' + appSafe(labels[o.status] || o.status) + '</span>' + action +
      '<button class="btn outline" onclick="openChatFromOrder(' + JSON.stringify(o.id) + ')">Mesaj</button></div>';
  }).join('');
  var empty = liveUser ? '<div class="empty">Henüz aktif iş birliği yok.</div>' : '<div class="empty">İşlerini görmek için giriş yap.</div>';
  document.getElementById('ordersList').innerHTML = html || empty;
  document.getElementById('dashOrders').innerHTML = html || empty;
  var count = document.getElementById('activeOrders');
  if (count) count.textContent = orders.filter(function (x) { return x.status === 'in_progress' || x.status === 'delivered'; }).length;
}
async function deliverOrder(id) {
  var note = prompt('Teslim notu veya dosya bağlantısı (isteğe bağlı):') || '';
  var result = await supabaseClient.rpc('mark_order_delivered', { p_order_id: id, p_delivery_note: note });
  if (result.error) { toast('Teslim kaydedilemedi: ' + result.error.message); return; }
  toast('İş teslim edildi.'); await loadOrders();
}
async function completeOrder(id) {
  var result = await supabaseClient.rpc('confirm_order_completed', { p_order_id: id });
  if (result.error) { toast('Onay kaydedilemedi: ' + result.error.message); return; }
  toast('İş tamamlandı.'); await loadOrders();
}
function openReviewForm(orderId) {
  var order = orders.find(function (x) { return x.id === orderId; });
  if (!order || order.status !== 'completed' || order.reviewed) return;
  document.getElementById('modalTitle').textContent = order.person + ' için değerlendirmen';
  document.getElementById('modalContent').innerHTML =
    '<p>Bu iş birliği bittikten sonra karşı tarafla deneyimini paylaş.</p>' +
    '<div class="formrow"><label>Puanın</label><select id="reviewRating"><option value="5">5 — Çok iyi</option><option value="4">4 — İyi</option><option value="3">3 — Orta</option><option value="2">2 — Geliştirilebilir</option><option value="1">1 — Kötü</option></select></div>' +
    '<div class="formrow"><label>Yorumun (isteğe bağlı)</label><textarea id="reviewBody" maxlength="2000" placeholder="İş birliği deneyimini anlat..."></textarea></div>' +
    '<button class="btn primary" style="width:100%;margin-top:18px" onclick="submitReview(' + JSON.stringify(orderId) + ')">Değerlendirmeyi gönder</button>';
  document.getElementById('modalback').classList.add('open');
}
async function submitReview(orderId) {
  if (!needUser()) return;
  var order = orders.find(function (x) { return x.id === orderId; });
  var rating = Number(document.getElementById('reviewRating').value);
  var body = document.getElementById('reviewBody').value.trim();
  if (!order || order.status !== 'completed' || order.reviewed || rating < 1 || rating > 5) {
    toast('Bu işi şu an değerlendiremezsin.'); return;
  }
  var result = await supabaseClient.from('reviews').insert({
    order_id: order.id, author_id: liveUser.id, freelancer_id: order.freelancer_id,
    reviewee_id: order.other_id, reviewee_role: order.buyer_id === liveUser.id ? 'freelancer' : 'buyer',
    rating: rating, body: body
  });
  if (result.error) { toast('Değerlendirme gönderilemedi: ' + result.error.message); return; }
  closeModal(); toast('Değerlendirmen kaydedildi.'); await loadOrders();
}
async function openChatFromOrder(id) {
  var order = orders.find(function (x) { return x.id === id; });
  if (!order) return;
  var other = order.buyer_id === liveUser.id ? order.freelancer_id : order.buyer_id;
  var p = await supabaseClient.from('profiles').select('display_name').eq('id', other).maybeSingle();
  await openChatWith(other, p.data ? p.data.display_name : 'Üye');
}

function showModal(type, arg) {
  var titles = { login: 'Tekrar hoş geldin', signup: 'Topluluğa katıl', post: 'İş ilanı yayınla',
    gig: 'Hizmet oluştur', profileEdit: 'Profilini düzenle', proposal: 'Teklif gönder',
    gigDetail: activeGig ? activeGig.title : 'Hizmet' };
  document.getElementById('modalTitle').textContent = titles[type] || 'üret';
  var content = '';
  if (type === 'login') content = '<p>Hesabına giriş yap.</p><div class="formrow"><label>E-posta</label><input id="authEmail" type="email" autocomplete="email"></div><div class="formrow"><label>Şifre</label><input id="authPassword" type="password" autocomplete="current-password"></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="authSubmit(\'login\')">Giriş yap</button><p style="text-align:center">Hesabın yok mu? <a onclick="showModal(\'signup\')">Üye ol</a></p>';
  else if (type === 'signup') content = '<div class="formgrid"><div class="formrow"><label>Ad</label><input id="signupFirst"></div><div class="formrow"><label>Soyad</label><input id="signupLast"></div></div><div class="formrow"><label>E-posta</label><input id="authEmail" type="email"></div><div class="formrow"><label>Şifre</label><input id="authPassword" type="password"></div><div class="formrow"><label>Hesap türü</label><select id="authRole"><option value="freelancer">Freelancer</option><option value="buyer">İş yaptıracağım</option><option value="both">Her ikisi</option></select></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="authSubmit(\'signup\')">Ücretsiz hesap oluştur</button>';
  else if (type === 'post') content = '<p>İhtiyacını paylaş; ücretsiz teklifler gelsin.</p><div class="formrow"><label>İşin başlığı</label><input id="postTitle" maxlength="140"></div><div class="formrow"><label>Proje detayları</label><textarea id="postDesc" maxlength="5000"></textarea></div><div class="formrow"><label>Kategori</label><select id="postCat">' + categories.map(function (x) { return '<option>' + appSafe(x[1]) + '</option>'; }).join('') + '</select></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="publishRequest()">İlanı yayınla</button>';
  else if (type === 'gig') content = '<p>Uzmanlığını ücretsiz hizmet ilanı olarak paylaş.</p><div class="formrow"><label>Hizmet başlığı</label><input id="gigTitle" maxlength="140"></div><div class="formrow"><label>Açıklama</label><textarea id="gigDesc" maxlength="5000"></textarea></div><div class="formrow"><label>Kategori</label><select id="gigCat">' + categories.map(function (x) { return '<option>' + appSafe(x[1]) + '</option>'; }).join('') + '</select></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="publishGig()">Hizmeti yayınla</button>';
  else if (type === 'proposal') content = '<p>Çözümünü ve çalışma şeklini anlat. Ödeme teklifi alınmaz.</p><div class="formrow"><label>Teklif mesajın</label><textarea id="proposalText" maxlength="5000"></textarea></div><div class="formrow"><label>Tahmini teslim süresi (gün)</label><input id="proposalDays" type="number" min="1" max="365"></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="submitProposal(' + JSON.stringify(arg) + ')">Teklif gönder</button>';
  else if (type === 'profileEdit') content = '<div class="formrow"><label>Ad soyad</label><input id="editName" value="' + appSafe(document.getElementById('profileName').textContent) + '"></div><div class="formrow"><label>Uzmanlık başlığı</label><input id="editTitle" value="' + appSafe(document.getElementById('profileTitle').textContent) + '"></div><div class="formrow"><label>Kendinden bahset</label><textarea id="editBio">' + appSafe(document.getElementById('profileBio').textContent) + '</textarea></div><button class="btn primary" style="width:100%;margin-top:18px" onclick="saveProfile()">Kaydet</button>';
  else if (type === 'gigDetail' && activeGig && activeGig.demo) content = '<span class="pill">DEMO · ÖRNEK HİZMET</span><p style="margin-top:14px">' + appSafe(activeGig.description || activeGig.title) + '</p><p style="font-size:12px;color:#657283">Bu profil ve hizmet, platformun nasıl görüneceğini göstermek için hazırlanmış örnektir.</p><button class="btn primary" style="width:100%;margin-top:8px" onclick="showModal(\'signup\')">Ücretsiz hesap oluştur</button>';
  else if (type === 'gigDetail' && activeGig) content = '<p>' + appSafe(activeGig.description || activeGig.title) + '</p><span class="pill">' + appSafe(activeGig.cat) + '</span><div style="display:flex;gap:10px;margin-top:18px"><button class="btn primary" style="flex:1" onclick="startCollaboration()">İş birliğini başlat</button><button class="btn pale" onclick="openChatWith(' + JSON.stringify(activeGig.seller_id) + ',' + JSON.stringify(activeGig.name) + ')">Mesaj gönder</button></div><p style="font-size:12px;color:#777;margin-top:13px">Para platformdan geçmez. İş kapsamını ve teslimi sohbetten kararlaştırın.</p>';
  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalback').classList.add('open');
}
async function go(id) {
  document.querySelectorAll('.page').forEach(function (page) { page.classList.remove('active'); });
  var page = document.getElementById(id);
  if (page) page.classList.add('active');
  if (id === 'services' || id === 'requests') await loadMarketplaceData();
  if (id === 'profile') { await loadMarketplaceData(); await renderProfile(); }
  if (id === 'inbox') await renderChat();
  if (id === 'dashboard' || id === 'orders') await loadOrders();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
async function renderProfile() {
  var mine = liveUser ? gigs.filter(function (g) { return g.seller_id === liveUser.id; }) : [];
  document.getElementById('profileGigs').innerHTML = mine.length ? mine.map(card).join('') : '<div class="empty">Üyelerin hizmetleri burada görünür.</div>';
  var list = document.getElementById('profileReviews'), summary = document.getElementById('profileRating');
  if (!liveUser) { list.innerHTML = '<div class="empty">Değerlendirmeleri görmek için giriş yap.</div>'; return; }
  var result = await supabaseClient.from('reviews').select('*').eq('reviewee_id', liveUser.id).order('created_at', { ascending: false });
  if (result.error) { list.innerHTML = '<div class="empty">Değerlendirmeler yüklenemedi.</div>'; return; }
  if (!result.data.length) {
    document.getElementById('profileFreelancerRating').textContent = 'Henüz puan yok';
    document.getElementById('profileBuyerRating').textContent = 'Henüz puan yok';
    list.innerHTML = '<div class="empty">Tamamlanan işlerden sonra yorumlar burada görünür.</div>'; return;
  }
  var authorIds = [...new Set(result.data.map(function (r) { return r.author_id; }))], authors = {};
  var people = await supabaseClient.from('profiles').select('id,display_name').in('id', authorIds);
  if (!people.error) people.data.forEach(function (p) { authors[p.id] = p.display_name; });
  ['freelancer', 'buyer'].forEach(function (role) {
    var roleRows = result.data.filter(function (r) { return r.reviewee_role === role; });
    var target = document.getElementById(role === 'freelancer' ? 'profileFreelancerRating' : 'profileBuyerRating');
    if (!roleRows.length) target.textContent = 'Henüz puan yok';
    else {
      var mean = roleRows.reduce(function (sum, r) { return sum + r.rating; }, 0) / roleRows.length;
      target.textContent = '★ ' + mean.toFixed(1) + ' · ' + roleRows.length + ' değerlendirme';
    }
  });
  list.innerHTML = result.data.map(function (r) {
    return '<article class="panel" style="margin:10px 0;padding:16px"><b>' + appSafe(authors[r.author_id] || 'Üye') +
      '</b><span style="float:right;color:#b18424">' + '★'.repeat(r.rating) + '</span>' +
      (r.body ? '<p style="font-size:13px;line-height:1.6;color:#656b62;margin:10px 0 0">' + appSafe(r.body) + '</p>' : '') +
      '<small style="display:block;color:#898f87;margin-top:8px">' + new Date(r.created_at).toLocaleDateString('tr-TR') + '</small></article>';
  }).join('');
}
async function initializeLiveApp() {
  if (!supabaseClient) { renderFeatured(); renderCards(); renderRequests(); renderOrders(); return; }
  await loadAccount(); await loadMarketplaceData(); await loadOrders();
  supabaseClient.auth.onAuthStateChange(function () {
    setTimeout(async function () { await loadAccount(); await loadMarketplaceData(); await loadOrders(); }, 0);
  });
}
initializeLiveApp();
