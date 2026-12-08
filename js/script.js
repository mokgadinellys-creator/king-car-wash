/* ============================================================
   KING'S CAR WASH — MAIN JAVASCRIPT (Elegant upgrade)
   ------------------------------------------------------------
   CONFIG — change these values if the business details change
   ============================================================ */
var WHATSAPP_NUMBER = '27754313701';              // 0754313701 in international format
var GA_MEASUREMENT_ID = 'G-B18Z8GSE1X';             // Google Analytics ID. Leave '' to switch tracking off.

/* ------------------------------------------------------------
   VISITOR ANALYTICS (Google Analytics 4)
   Does nothing until GA_MEASUREMENT_ID is filled in above.
   ------------------------------------------------------------ */
(function () {
    if (!GA_MEASUREMENT_ID) return;
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
})();

function track(eventName, params) {
    if (typeof window.gtag === 'function') window.gtag('event', eventName, params || {});
}

document.addEventListener('DOMContentLoaded', function () {

    /* ========================================================
       0. TRACK CLICKS ON WHATSAPP + PHONE LINKS
       ======================================================== */
    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        var info = { link_text: (a.textContent || '').trim().slice(0, 60), page_path: window.location.pathname };
        if (href.indexOf('https://wa.me/') === 0) {
            /* the "Send on WhatsApp" button shown after the booking form = booking sent */
            track(a.closest('#enquiryResponse') ? 'booking_whatsapp_click' : 'whatsapp_click', info);
        } else if (href.indexOf('tel:') === 0) {
            track('phone_click', info);
        }
    });

    /* ========================================================
       1. NAVIGATION (hamburger, scroll shadow, auto-close)
       ======================================================== */
    var header = document.querySelector('.site-header');
    var navButton = document.querySelector('.nav-toggle');
    var nav = document.getElementById('primary-nav');

    function setNav(open) {
        if (!nav || !navButton) return;
        nav.classList.toggle('is-open', open);
        navButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (navButton && nav) {
        navButton.addEventListener('click', function () {
            setNav(!nav.classList.contains('is-open'));
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setNav(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setNav(false);
        });
    }
    if (header) {
        var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 10); };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* Footer year */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    /* ========================================================
       2. SCROLL REVEAL
       ======================================================== */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ========================================================
       3. FAQ ACCORDION (services.html)
       ======================================================== */
    var accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var panel = btn.nextElementSibling;
            var isOpen = btn.getAttribute('aria-expanded') === 'true';

            accordionHeaders.forEach(function (other) {
                other.setAttribute('aria-expanded', 'false');
                other.nextElementSibling.style.maxHeight = null;
            });

            if (!isOpen) {
                btn.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }
        });
    });

    /* ========================================================
       4. GALLERY LIGHTBOX (home + services)
       ======================================================== */
    var lightbox = document.getElementById('lightbox');
    if (lightbox) {
        var links = Array.prototype.slice.call(document.querySelectorAll('.lightbox-link'));
        var lbImg = document.getElementById('lightbox-img');
        var lbCaption = document.getElementById('lightbox-caption');
        var btnClose = lightbox.querySelector('.lightbox-close');
        var btnPrev = lightbox.querySelector('.lightbox-prev');
        var btnNext = lightbox.querySelector('.lightbox-next');
        var currentIndex = 0;
        var lastFocused = null;

        var showImage = function (index) {
            if (index < 0) index = links.length - 1;
            if (index >= links.length) index = 0;
            currentIndex = index;
            var link = links[index];
            lbImg.src = link.getAttribute('href');
            lbImg.alt = link.querySelector('img').alt;
            lbCaption.textContent = link.dataset.caption || '';
        };
        var openLightbox = function (index) {
            lastFocused = document.activeElement;
            showImage(index);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            btnClose.focus();
        };
        var closeLightbox = function () {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            if (lastFocused) lastFocused.focus();
        };

        links.forEach(function (link, i) {
            link.addEventListener('click', function (e) { e.preventDefault(); openLightbox(i); });
        });
        btnClose.addEventListener('click', closeLightbox);
        btnPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
        btnNext.addEventListener('click', function () { showImage(currentIndex + 1); });
        lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
        document.addEventListener('keydown', function (e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });

        /* swipe on touch screens */
        var touchX = null;
        lightbox.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
        lightbox.addEventListener('touchend', function (e) {
            if (touchX === null) return;
            var dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) showImage(currentIndex + (dx < 0 ? 1 : -1));
            touchX = null;
        }, { passive: true });
    }

    /* ========================================================
       5. SERVICE SEARCH FILTER (services.html)
       ======================================================== */
    var searchInput = document.getElementById('serviceSearch');
    if (searchInput) {
        var cards = document.querySelectorAll('.service-card');
        var status = document.getElementById('searchStatus');
        searchInput.addEventListener('input', function () {
            var q = this.value.trim().toLowerCase();
            var visible = 0;
            cards.forEach(function (card) {
                var haystack = ((card.dataset.name || '') + ' ' + card.textContent).toLowerCase();
                var show = haystack.indexOf(q) !== -1;
                card.style.display = show ? '' : 'none';
                if (show) visible++;
            });
            if (status) {
                status.textContent = q
                    ? (visible ? visible + ' service(s) match "' + q + '".' : 'No services match "' + q + '". Call us for a custom quote.')
                    : '';
            }
        });
    }

    /* ========================================================
       6. LATEST REVIEW ROTATOR (index.html)
       ======================================================== */
    var liveText = document.getElementById('liveReviewText');
    var liveAuthor = document.getElementById('liveReviewAuthor');
    if (liveText && liveAuthor) {
        var reviews = [
            { text: 'The best service ever — friendly and professional. Keep making us smile King.', author: 'Moloko Caro' },
            { text: 'Passionate and very attentive washes — your car feels brand new every time.', author: 'Meek Brad' },
            { text: 'Best in the province! Service delivery on point.', author: 'Mahlatse Selowa' },
            { text: 'My car looks brand new every time it gets that magical touch.', author: 'A happy customer' }
        ];
        var r = 0;
        var showReview = function (first) {
            var paint = function () {
                liveText.textContent = '\u201C' + reviews[r].text + '\u201D';
                liveAuthor.textContent = '\u2014 ' + reviews[r].author;
                r = (r + 1) % reviews.length;
                liveText.classList.remove('fade-out');
                liveAuthor.classList.remove('fade-out');
            };
            if (first) { paint(); return; }
            liveText.classList.add('fade-out');
            liveAuthor.classList.add('fade-out');
            setTimeout(paint, 400);
        };
        showReview(true);
        setInterval(showReview, 6000);
    }

    /* ========================================================
       7. ENQUIRY FORM (enquiry.html)
       ======================================================== */
    var enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
        /* Prices match the Services page */
        var PRICES = {
            'normal': { 'hatchback': 109.99, 'sedan': 109.99, 'suv': 109.99, 'seven-seater': 109.99 },
            'detail': { 'hatchback': 399.99, 'sedan': 499.99, 'suv': 599.99, 'seven-seater': 599.99 }
        };
        var VEHICLE_NAMES = {
            'hatchback': 'Hatchback',
            'sedan': 'Sedan',
            'suv': 'SUV / Single Cab / Super Cab',
            'seven-seater': '7 Seater / Double Cab'
        };
        var fields = ['name', 'phone', 'service', 'vehicle', 'date', 'time'];
        var msgEl = document.getElementById('message');
        var dateEl = document.getElementById('date');

        /* Pre-select a service from the link (e.g. enquiry.html?service=interior) */
        var urlParams = new URLSearchParams(window.location.search);
        var wanted = urlParams.get('service');
        var wantedVehicle = urlParams.get('vehicle');
        var svcSelect = document.getElementById('service');
        var vehSelect = document.getElementById('vehicle');
        if (wanted && svcSelect && PRICES[wanted]) svcSelect.value = wanted;
        if (wantedVehicle && vehSelect && VEHICLE_NAMES[wantedVehicle]) vehSelect.value = wantedVehicle;

        /* Booking times: 9am-5pm; detail packages only until 4pm */
        var LAST_BOOKING = '17:00';
        var LAST_DETAIL = '16:00';
        var timeEl = document.getElementById('time');
        var timeHint = document.getElementById('timeHint');
        var fmt12 = function (t) {
            var p = t.split(':'), h = +p[0];
            return ((h % 12) || 12) + ':' + p[1] + (h < 12 ? ' am' : ' pm');
        };
        var syncTimeOptions = function () {
            if (!timeEl || !svcSelect) return;
            var isDetail = svcSelect.value === 'detail';
            var limit = isDetail ? LAST_DETAIL : LAST_BOOKING;
            Array.prototype.forEach.call(timeEl.options, function (opt) {
                if (!opt.value) return;
                var late = opt.value > limit;
                opt.disabled = late;
                opt.hidden = late;
            });
            var errT = document.getElementById('err-time');
            if (timeEl.value && timeEl.value > limit) {
                timeEl.value = '';
                if (errT) errT.textContent = 'Detail packages can only be booked up to 4pm \u2014 please choose an earlier time.';
                timeEl.classList.add('invalid');
            }
            if (timeHint) {
                timeHint.textContent = isDetail
                    ? 'Detail packages can only be booked from 9am up to 4pm.'
                    : 'Bookings are from 9am to 5pm. (Detail packages can only be booked up to 4pm.)';
            }
        };
        if (svcSelect) svcSelect.addEventListener('change', syncTimeOptions);
        enquiryForm.addEventListener('reset', function () { setTimeout(syncTimeOptions, 0); });
        syncTimeOptions();

        /* Don't allow past dates in the picker */
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        var now = new Date();
        if (dateEl) dateEl.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

        var parseLocalDate = function (value) {
            var p = value.split('-');
            return new Date(+p[0], +p[1] - 1, +p[2]);
        };
        var cleanPhone = function (v) { return v.replace(/[\s-]/g, ''); };
        var errorEl = function (id) { return document.getElementById('err-' + id); };

        var validateField = function (id) {
            var el = document.getElementById(id);
            var err = errorEl(id);
            if (!el || !err) return true;
            var msg = '';
            el.classList.remove('invalid');
            err.textContent = '';

            if (!el.value.trim()) msg = 'This field is required.';
            if (!msg && id === 'name' && el.value.trim().length < 2) msg = 'Name must be at least 2 characters.';
            if (!msg && id === 'phone' && !/^0[0-9]{9}$/.test(cleanPhone(el.value))) msg = 'Phone must be 10 digits starting with 0 (e.g. 0754313701).';
            if (!msg && id === 'date') {
                var today = new Date(); today.setHours(0, 0, 0, 0);
                if (parseLocalDate(el.value) < today) msg = 'Preferred date cannot be in the past.';
            }
            if (!msg && id === 'time') {
                var limit = svcSelect.value === 'detail' ? LAST_DETAIL : LAST_BOOKING;
                if (el.value < '09:00' || el.value > LAST_BOOKING) {
                    msg = 'Bookings are only from 9am to 5pm.';
                } else if (el.value > limit) {
                    msg = 'Detail packages can only be booked up to 4pm.';
                } else if (dateEl.value) {
                    var n = new Date();
                    if (parseLocalDate(dateEl.value).toDateString() === n.toDateString() &&
                        el.value <= pad(n.getHours()) + ':' + pad(n.getMinutes())) {
                        msg = 'That time has already passed today. Please choose a later time or another date.';
                    }
                }
            }
            if (msg) { el.classList.add('invalid'); err.textContent = msg; return false; }
            return true;
        };

        if (dateEl) dateEl.addEventListener('change', function () { if (timeEl && timeEl.value) validateField('time'); });

        fields.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.addEventListener('blur', function () { validateField(id); });
        });
        if (msgEl) {
            msgEl.addEventListener('blur', function () {
                var err = document.getElementById('err-message');
                var tooLong = msgEl.value.length > 500;
                err.textContent = tooLong ? 'Notes must be 500 characters or fewer.' : '';
                msgEl.classList.toggle('invalid', tooLong);
            });
        }

        enquiryForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var ok = true;
            fields.forEach(function (id) { if (!validateField(id)) ok = false; });
            if (msgEl && msgEl.value.length > 500) {
                ok = false;
                document.getElementById('err-message').textContent = 'Notes must be 500 characters or fewer.';
            }

            var box = document.getElementById('enquiryResponse');
            if (!ok) {
                box.textContent = '\u26A0\uFE0F Please correct the highlighted fields.';
                box.className = 'form-response fail';
                box.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            var name = document.getElementById('name').value.trim();
            var phone = cleanPhone(document.getElementById('phone').value);
            var svc = document.getElementById('service').value;
            var veh = document.getElementById('vehicle').value;
            var svcText = document.getElementById('service').selectedOptions[0].text.split(' \u2014')[0];
            var vehText = VEHICLE_NAMES[veh];
            var price = PRICES[svc][veh];
            var dateStr = parseLocalDate(dateEl.value).toLocaleDateString('en-ZA', {
                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
            });
            var timeStr = fmt12(timeEl.value);
            var vol = document.getElementById('volunteer').value;
            var notes = msgEl ? msgEl.value.trim() : '';

            var wa = 'Hi King\u2019s Car Wash, I\u2019d like to book a wash.\n\n' +
                'Name: ' + name + '\n' +
                'Phone: ' + phone + '\n' +
                'Service: ' + svcText + '\n' +
                'Vehicle: ' + vehText + '\n' +
                'Preferred date: ' + dateStr + '\n' +
                'Preferred time: ' + timeStr + '\n' +
                (notes ? 'Notes: ' + notes + '\n' : '') +
                (vol !== 'no' ? 'I\u2019d also like to ' + vol + '.\n' : '');
            var waLink = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(wa);

            var html = 'Thank you, <strong></strong>! Your booking request is ready.<br><br>' +
                '<strong>Service:</strong> ' + svcText + '<br>' +
                '<strong>Vehicle:</strong> ' + vehText + '<br>' +
                '<strong>Estimated price:</strong> R' + price.toFixed(2) + (svc === 'detail' && veh === 'seven-seater' ? ' (from)' : '') + '<br>' +
                '<strong>Requested date:</strong> ' + dateStr + '<br>' +
                '<strong>Requested time:</strong> ' + timeStr + '<br><br>' +
                '<strong>Last step:</strong> tap the button below to send this to us on WhatsApp so we can confirm your slot.<br>' +
                '<a class="btn btn-primary" href="' + waLink + '" target="_blank" rel="noopener">Send on WhatsApp</a>';
            if (vol !== 'no') {
                html += '<br><br><strong>' + (vol === 'volunteer' ? 'Volunteer' : 'Sponsor') + ' interest noted</strong> \u2014 our founder will be in touch.';
            }
            box.innerHTML = html;
            box.querySelector('strong').textContent = name;   // safe insert of the visitor's name
            track('booking_request', { service: svc, vehicle: veh });
            box.className = 'form-response success';
            box.scrollIntoView({ behavior: 'smooth', block: 'center' });

            enquiryForm.reset();
            fields.forEach(function (id) { var err = errorEl(id); if (err) err.textContent = ''; });
            var em = document.getElementById('err-message'); if (em) em.textContent = '';
        });
    }

    /* ========================================================
       8. MAPS — tabs + Leaflet (contact.html)
       ======================================================== */
    var leafletMap = null;
    var mapEl = document.getElementById('leaflet-map');
    if (mapEl && typeof L !== 'undefined') {
        var pos = [-23.6406164, 30.2116718];
        leafletMap = L.map('leaflet-map', { scrollWheelZoom: false }).setView(pos, 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(leafletMap);
        var crown = L.divIcon({ className: 'kcw-marker', html: '\u265B', iconSize: [38, 38], iconAnchor: [19, 19], popupAnchor: [0, -22] });
        L.marker(pos, { icon: crown }).addTo(leafletMap)
            .bindPopup('<strong>King\u2019s Car Wash</strong><br>2097 Ga-Kgapane-A<br>Modjadjiskloof, 0838<br><a href="tel:0754313701">075 431 3701</a>')
            .openPopup();
    }

    var mapTabs = document.querySelectorAll('.map-tab');
    mapTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            mapTabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
            document.querySelectorAll('.map-panel').forEach(function (p) {
                p.classList.toggle('is-active', p.id === tab.getAttribute('aria-controls'));
            });
            if (leafletMap) setTimeout(function () { leafletMap.invalidateSize(); }, 50);
        });
    });

});
