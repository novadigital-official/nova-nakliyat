/* ══════════════════════════════════════════════════════════════
   NOVA NAKLİYAT - INTERACTIVE LOGIC, UI & CONVERSION TRACKING (ANTALYA)
   ══════════════════════════════════════════════════════════════ */

window.dataLayer = window.dataLayer || [];
function gtag(){ window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Elevation
    const header = document.getElementById('siteHeader');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 2. Mobile Menu Drawer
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

    // 3. FAQ Accordion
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

    // 4. Legal Modal
    const legalTexts = {
        gizlilik: {
            title: 'Gizlilik Politikası',
            body: 'Antalya\'da Nakliyat (NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ), fiyat teklifi ve taşınma planlaması için paylaştığınız bilgileri yalnızca hizmet sunumu amacıyla kullanır ve üçüncü şahıslarla paylaşmaz.'
        },
        kvkk: {
            title: 'KVKK Aydınlatma Metni',
            body: '6698 sayılı KVKK kapsamında ilettiğiniz iletişim ve adres bilgileri yalnızca evden eve nakliyat teklifi, sözleşme ve sigorta poliçesi süreçlerinde işlenir. Talepleriniz için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        sozlesme: {
            title: 'Sabit Fiyat & Taşıma Sözleşmesi',
            body: 'Taşıma öncesi oda sayısı, kat, dış asansör ve güzergah detayları yazılı olarak onaylanır. Belirtilen kapsam dışında taşınma günü sürpriz ek ücret talep edilmez; tüm eşyalar emtia taşıma sigortası kapsamındadır.'
        },
        cerez: {
            title: 'Çerez Politikası',
            body: 'Sitemiz kullanıcı deneyimini iyileştirmek ve anonim trafik istatistiklerini ölçmek için temel analiz çerezleri (Google Analytics 4) kullanır.'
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
    }

    // 5. Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 6. Calculator Logic
    const calcRoom = document.getElementById('calcRoom');
    const calcElevator = document.getElementById('calcElevator');
    const calcDistrict = document.getElementById('calcDistrict');
    const calcName = document.getElementById('calcName');
    const calcPhone = document.getElementById('calcPhone');
    const totalNakliyatPrice = document.getElementById('totalNakliyatPrice');

    const updateNakliyatPrice = () => {
        if (!totalNakliyatPrice) return;
        let roomBase = calcRoom ? (parseInt(calcRoom.value, 10) || 17000) : 17000;
        let elevatorFee = 0;
        const elevVal = calcElevator ? calcElevator.value : '0';
        if (elevVal === '1') elevatorFee = 3000;
        else if (elevVal === '2') elevatorFee = 6000;

        let districtFee = 0;
        const distVal = calcDistrict ? calcDistrict.value : 'muratpasa';
        if (distVal === 'dosemealti') districtFee = 1500;
        else if (distVal === 'serik-belek' || distVal === 'kemer') districtFee = 2000;
        else if (distVal === 'alanya') districtFee = 4000;

        const totalPrice = roomBase + elevatorFee + districtFee;
        totalNakliyatPrice.textContent = `${totalPrice.toLocaleString('tr-TR')} TL`;
    };

    if (calcRoom) calcRoom.addEventListener('change', updateNakliyatPrice);
    if (calcElevator) calcElevator.addEventListener('change', updateNakliyatPrice);
    if (calcDistrict) calcDistrict.addEventListener('change', updateNakliyatPrice);

    updateNakliyatPrice();

    const btnAction = document.getElementById('btnCalculateNakliyat') || document.getElementById('btnLockNakliyatPrice');
    if (btnAction) {
        btnAction.addEventListener('click', () => {
            const roomText = calcRoom ? calcRoom.options[calcRoom.selectedIndex].text : '1+1 Daire Taşıma';
            const elevText = calcElevator ? calcElevator.options[calcElevator.selectedIndex].text : 'Asansörsüz';
            const distText = calcDistrict ? calcDistrict.options[calcDistrict.selectedIndex].text : 'Muratpaşa';
            const finalPrice = totalNakliyatPrice ? totalNakliyatPrice.textContent : '17.000 TL';
            const nameVal = calcName && calcName.value.trim() ? calcName.value.trim() : 'Belirtilmedi';
            const phoneVal = calcPhone && calcPhone.value.trim() ? calcPhone.value.trim() : 'Belirtilmedi';

            const leadValue = parseInt(finalPrice.replace(/\D/g, ''), 10) || 17000;
            gtag('event', 'generate_lead', {
                conversion_type: 'whatsapp_nakliyat_calc',
                package_type: roomText,
                elevator_type: elevText,
                value: leadValue,
                currency: 'TRY'
            });
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Nakliyat Teklifi', value: leadValue, currency: 'TRY' });
            }

            const message = `Merhaba, AntalyadaNakliyat.com.tr üzerinden ulaştım. Evden eve nakliyat için sabit fiyatlı teklifinizi almak istiyorum:\n\n• Müşteri: ${nameVal}\n• Telefon: ${phoneVal}\n• Ev / Oda Tipi: ${roomText}\n• Asansör Durumu: ${elevText}\n• Güzergah: ${distText}\n• Hesaplanan Tutar: ${finalPrice}`;
            window.open(`https://wa.me/905070871789?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // 7. Phone and WhatsApp link click tracking
    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link) return;

        const isPhone = link.getAttribute('href').startsWith('tel:');
        gtag('event', isPhone ? 'contact_phone_click' : 'contact_whatsapp_click', {
            lead_category: isPhone ? 'Nakliyat Telefon' : 'Nakliyat WhatsApp',
            page_path: window.location.pathname,
            transport_type: 'beacon'
        });
        if (typeof fbq === 'function') {
            fbq('track', 'Contact', { content_name: isPhone ? 'Phone Call' : 'WhatsApp' });
        }
    });
});
