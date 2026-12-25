window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (navToggle && mobileDrawer) {
        navToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });
        mobileDrawer.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    document.querySelectorAll('.faq-item .faq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Antalya\'da Nakliyat (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), taşıma talebinizde paylaştığınız bilgileri yalnızca fiyat teklifi ve nakliyat planlaması amacıyla kullanır.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı Kanun kapsamında telefon veya WhatsApp üzerinden ilettiğiniz iletişim ve taşınma bilgileri yalnızca hizmet sözleşmesi ve operasyon yürütümü için işlenir. Bilgi ve silme talepleri için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Bu site ziyaretçi istatistiklerini anonim olarak ölçmek amacıyla Google Analytics 4 kullanır. Tarayıcı ayarlarınızdan çerezleri kapatabilirsiniz.'
        }
    };

    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalModalTitle');
    const legalBody = document.getElementById('legalModalBody');
    const legalClose = document.getElementById('legalClose');
    if (legalModal && legalTitle && legalBody) {
        document.querySelectorAll('.legal-btn').forEach((b) => {
            b.addEventListener('click', () => {
                const entry = legalTexts[b.getAttribute('data-legal')] || legalTexts.gizlilik;
                legalTitle.textContent = entry.title;
                legalBody.textContent = entry.body;
                legalModal.classList.add('open');
            });
        });
        legalClose?.addEventListener('click', () => legalModal.classList.remove('open'));
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) legalModal.classList.remove('open');
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && legalModal.classList.contains('open')) {
                legalModal.classList.remove('open');
            }
        });
    }

    const roomGroup = document.getElementById('roomGroup');
    const liftGroup = document.getElementById('liftGroup');
    const routeSelect = document.getElementById('routeSelect');
    const priceOut = document.getElementById('nakliyatPrice');
    const btnWa = document.getElementById('btnNakliyatWa');

    let roomPrice = 21000;
    let roomLabel = '2+1 Daire';
    let liftAdd = 2500;
    let liftLabel = 'Tek adres asansör';

    function updatePrice() {
        if (!priceOut) return;
        const routeAdd = routeSelect ? parseInt(routeSelect.value, 10) || 0 : 0;
        const total = roomPrice + liftAdd + routeAdd;
        priceOut.textContent = total.toLocaleString('tr-TR') + ' TL';
    }

    roomGroup?.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
            roomGroup.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            roomPrice = parseInt(btn.getAttribute('data-price'), 10) || 21000;
            roomLabel = btn.getAttribute('data-label') || '2+1 Daire';
            updatePrice();
        });
    });

    liftGroup?.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
            liftGroup.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            liftAdd = parseInt(btn.getAttribute('data-add'), 10) || 0;
            liftLabel = btn.getAttribute('data-label') || 'Tek adres asansör';
            updatePrice();
        });
    });

    routeSelect?.addEventListener('change', updatePrice);

    btnWa?.addEventListener('click', () => {
        const routeText = routeSelect ? routeSelect.options[routeSelect.selectedIndex].text : 'Antalya merkez içi';
        const priceText = priceOut ? priceOut.textContent : '23.500 TL';
        const val = parseInt(priceText.replace(/\D/g, ''), 10) || 23500;
        gtag('event', 'generate_lead', {
            conversion_type: 'whatsapp_calculator',
            lead_category: 'Nakliyat Teklif',
            value: val,
            currency: 'TRY'
        });
        const msg = `Merhaba, Antalya evden eve nakliyat için kesin fiyat almak istiyorum.%0AEv tipi: ${encodeURIComponent(roomLabel)}%0AAsansör: ${encodeURIComponent(liftLabel)}%0AGüzergah: ${encodeURIComponent(routeText)}%0ATahmini tutar: ${encodeURIComponent(priceText)}`;
        window.open(`https://wa.me/905070871789?text=${msg}`, '_blank');
    });

    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;
        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Nakliyat Telefon' : 'Nakliyat WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
    });

    updatePrice();
});
