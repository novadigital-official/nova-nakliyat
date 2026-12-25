/* ==========================================================================
   ANTALYA'DA NAKLİYAT — INTERACTIVE LOGIC, SMART CALCULATOR & TRACKING (2026)
   ========================================================================== */

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Elevation
    const header = document.getElementById('siteHeader');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 14);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 2. Mobile Menu Drawer
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (navToggle && mobileDrawer) {
        const closeDrawer = () => {
            mobileDrawer.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        };
        navToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });
        mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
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
            body: '6698 sayılı KVKK kapsamında ilettiğiniz iletişim ve adres bilgileri yalnızca evden eve nakliyat teklifi, yazılı sözleşme ve emtia sigortası poliçesi süreçlerinde işlenir. Talepleriniz için 0507 087 17 89 üzerinden ulaşabilirsiniz.'
        },
        sozlesme: {
            title: 'Sabit Fiyat & Taşıma Sözleşmesi',
            body: 'Taşıma öncesi oda sayısı, kat, dış cephe asansörü ve güzergah detayları yazılı olarak onaylanır. Belirtilen kapsam dışında taşınma günü sürpriz ek ücret talep edilmez; tüm eşyalar emtia taşıma sigortası kapsamındadır.'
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
        const closeModal = () => legalModal.classList.remove('open');
        legalClose?.addEventListener('click', closeModal);
        legalModal.addEventListener('click', (e) => {
            if (e.target === legalModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && legalModal.classList.contains('open')) closeModal();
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
        }, { threshold: 0.1 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 6. Smart Bento Calculator Logic (Tactile Chips + Live Carbon Receipt)
    const calcState = {
        roomPrice: 17000,
        roomLabel: '1+1 Daire',
        elevFee: 0,
        elevLabel: 'Asansörsüz (Zemin / Giriş)',
        distFee: 0,
        distLabel: 'Muratpaşa (Şehir İçi)'
    };

    const totalEl = document.getElementById('totalNakliyatPrice');
    const summaryRoomLabel = document.getElementById('summaryRoomLabel');
    const summaryRoomPrice = document.getElementById('summaryRoomPrice');
    const summaryElevLabel = document.getElementById('summaryElevLabel');
    const summaryElevPrice = document.getElementById('summaryElevPrice');
    const summaryDistLabel = document.getElementById('summaryDistLabel');
    const summaryDistPrice = document.getElementById('summaryDistPrice');
    const calcName = document.getElementById('calcName');
    const calcPhone = document.getElementById('calcPhone');

    const formatTRY = (amount) => `₺${amount.toLocaleString('tr-TR')}`;

    const renderReceipt = (animate = false) => {
        const total = calcState.roomPrice + calcState.elevFee + calcState.distFee;
        if (summaryRoomLabel) summaryRoomLabel.textContent = calcState.roomLabel;
        if (summaryRoomPrice) summaryRoomPrice.textContent = formatTRY(calcState.roomPrice);
        if (summaryElevLabel) summaryElevLabel.textContent = calcState.elevLabel.replace(/\s*\(.*?\)/, '');
        if (summaryElevPrice) summaryElevPrice.textContent = calcState.elevFee > 0 ? `+${formatTRY(calcState.elevFee)}` : '₺0';
        if (summaryDistLabel) summaryDistLabel.textContent = calcState.distLabel.replace(/\s*\(.*?\)/, '');
        if (summaryDistPrice) summaryDistPrice.textContent = calcState.distFee > 0 ? `+${formatTRY(calcState.distFee)}` : 'Dahil';

        if (totalEl) {
            totalEl.textContent = formatTRY(total);
            if (animate) {
                totalEl.classList.remove('bump');
                void totalEl.offsetWidth;
                totalEl.classList.add('bump');
                setTimeout(() => totalEl.classList.remove('bump'), 200);
            }
        }
    };

    document.querySelectorAll('[data-calc-group]').forEach((chip) => {
        chip.addEventListener('click', () => {
            const group = chip.getAttribute('data-calc-group');
            document.querySelectorAll(`[data-calc-group="${group}"]`).forEach((sibling) => {
                sibling.classList.remove('active');
                sibling.setAttribute('aria-pressed', 'false');
            });
            chip.classList.add('active');
            chip.setAttribute('aria-pressed', 'true');

            if (group === 'room') {
                calcState.roomPrice = parseInt(chip.getAttribute('data-value'), 10) || 17000;
                calcState.roomLabel = chip.getAttribute('data-label') || '1+1 Daire';
            } else if (group === 'elevator') {
                calcState.elevFee = parseInt(chip.getAttribute('data-fee'), 10) || 0;
                calcState.elevLabel = chip.getAttribute('data-label') || 'Asansörsüz';
            } else if (group === 'district') {
                calcState.distFee = parseInt(chip.getAttribute('data-fee'), 10) || 0;
                calcState.distLabel = chip.getAttribute('data-label') || 'Muratpaşa';
            }

            renderReceipt(true);
        });
    });

    renderReceipt(false);

    const btnAction = document.getElementById('btnCalculateNakliyat');
    if (btnAction) {
        btnAction.addEventListener('click', () => {
            const total = calcState.roomPrice + calcState.elevFee + calcState.distFee;
            const finalPrice = formatTRY(total);
            const nameVal = calcName && calcName.value.trim() ? calcName.value.trim() : 'Belirtilmedi';
            const phoneVal = calcPhone && calcPhone.value.trim() ? calcPhone.value.trim() : 'Belirtilmedi';

            gtag('event', 'generate_lead', {
                conversion_type: 'whatsapp_nakliyat_calc',
                package_type: calcState.roomLabel,
                elevator_type: calcState.elevLabel,
                value: total,
                currency: 'TRY'
            });
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Nakliyat Teklifi', value: total, currency: 'TRY' });
            }

            const message = `Merhaba, AntalyadaNakliyat.com.tr üzerinden ulaştım. Evden eve nakliyat için sabit fiyatlı teklifinizi almak istiyorum:\n\n• Müşteri: ${nameVal}\n• Telefon: ${phoneVal}\n• Ev / Oda Tipi: ${calcState.roomLabel}\n• Asansör Durumu: ${calcState.elevLabel}\n• Güzergah: ${calcState.distLabel}\n• Tahmini Tutar: ${finalPrice}`;
            window.open(`https://wa.me/905070871789?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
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
