/* ==========================================
   APP SCRIPT - INTERACTIVE SMM WIDGETS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DATA CONFIGURATION (Based on real website platforms)
    // ----------------------------------------------------
    const servicesData = {
        images: [
            { id: 'ig_followers_real', name: { ar: 'متابعين إنستغرام - حسابات حقيقية عالية الجودة', en: 'Instagram Followers - Real High Quality' }, pricePerK: 0.89, speed: { ar: 'فوري (0-15 دقيقة)', en: 'Instant (0-15 mins)' } },
            { id: 'ig_likes_fast', name: { ar: 'لايكات إنستغرام - توصيل سريع وضمان التعويض', en: 'Instagram Likes - Fast Delivery & Guarantee' }, pricePerK: 0.35, speed: { ar: 'فوري (1-5 دقائق)', en: 'Instant (1-5 mins)' } },
            { id: 'fb_page_likes', name: { ar: 'إعجابات ومتابعات لصفحات فيسبوك', en: 'Facebook Page Likes & Followers' }, pricePerK: 1.60, speed: { ar: 'خلال 10 دقائق', en: 'Within 10 mins' } }
        ],
        shorts: [
            { id: 'tt_followers_active', name: { ar: 'متابعين تيك توك - حسابات نشطة وثبات ممتاز', en: 'TikTok Followers - Active Accounts & High Retention' }, pricePerK: 1.20, speed: { ar: 'خلال 5-30 دقيقة', en: 'Within 5-30 mins' } },
            { id: 'tt_views_boost', name: { ar: 'مشاهدات تيك توك - زيادة انتشار سريعة جداً', en: 'TikTok Views - Ultra Fast Growth Boost' }, pricePerK: 0.50, speed: { ar: 'فوري (خلال ثوانٍ)', en: 'Instant (seconds)' } },
            { id: 'ig_reels_views', name: { ar: 'مشاهدات ريلز إنستغرام - خوادم سريعة جداً', en: 'Instagram Reels Views - High Speed Servers' }, pricePerK: 0.15, speed: { ar: 'فوري', en: 'Instant' } }
        ],
        kick: [
            { id: 'kick_followers_premium', name: { ar: 'متابعين منصة Kick - حسابات ممتازة ومستقرة', en: 'Kick Followers - Premium & Stable Profiles' }, pricePerK: 1.20, speed: { ar: 'خلال 10-30 دقيقة', en: 'Within 10-30 mins' } },
            { id: 'kick_live_viewers', name: { ar: 'مشاهدات بث مباشر Kick - مدة 60 دقيقة', en: 'Kick Live Stream Viewers - 60 Min Duration' }, pricePerK: 3.50, speed: { ar: 'فوري عند البث', en: 'Instant on stream' } }
        ],
        networks: [
            { id: 'fb_profile_followers', name: { ar: 'متابعين بروفايل فيسبوك الشخصي', en: 'Facebook Profile Followers' }, pricePerK: 1.50, speed: { ar: 'خلال ساعة واحدة', en: 'Within 1 hour' } },
            { id: 'li_connections_real', name: { ar: 'اتصالات ومتابعين شبكة لينكد إن', en: 'LinkedIn Connections & Followers' }, pricePerK: 14.00, speed: { ar: '1-3 ساعات بدء', en: '1-3 hours start' } }
        ],
        micro: [
            { id: 'tw_followers_real', name: { ar: 'متابعين منصة إكس (تويتر) - حقيقي ومستقر', en: 'X (Twitter) Followers - Real & Stable' }, pricePerK: 2.00, speed: { ar: 'خلال ساعة واحدة', en: 'Within 1 hour' } },
            { id: 'tw_likes_engagement', name: { ar: 'إعجابات وتفاعل لتغريدات منصة إكس', en: 'X (Twitter) Likes & Engagement' }, pricePerK: 0.90, speed: { ar: 'فوري (5 دقائق)', en: 'Instant (5 mins)' } }
        ],
        channels: [
            { id: 'tg_channel_members', name: { ar: 'أعضاء قنوات تيليجرام - بدون نقص وحقيقي', en: 'Telegram Channel Members - No Drop Real Profiles' }, pricePerK: 0.80, speed: { ar: 'فوري (0-5 دقائق)', en: 'Instant (0-5 mins)' } },
            { id: 'tg_post_views', name: { ar: 'مشاهدات منشورات قنوات تيليجرام', en: 'Telegram Channel Post Views' }, pricePerK: 0.08, speed: { ar: 'فوري', en: 'Instant' } }
        ],
        audio: [
            { id: 'sp_premium_plays', name: { ar: 'استماعات سبوتيفاي - حسابات بريميوم حقيقية', en: 'Spotify Plays - Premium Real Accounts' }, pricePerK: 1.00, speed: { ar: 'خلال ساعة إلى ساعتين', en: 'Within 1-2 hours' } },
            { id: 'sc_plays_boost', name: { ar: 'استماعات ساوند كلاود - سرعة تسليم عالية', en: 'SoundCloud Plays - High Speed Boost' }, pricePerK: 0.40, speed: { ar: 'فوري', en: 'Instant' } }
        ],
        live: [
            { id: 'tw_live_viewers', name: { ar: 'مشاهدي بث مباشر تويتش - ثبات كامل للبث', en: 'Twitch Live Viewers - Fully Stable Stream' }, pricePerK: 1.50, speed: { ar: 'فوري عند البث', en: 'Instant on stream' } },
            { id: 'yt_live_viewers', name: { ar: 'مشاهدي بث مباشر يوتيوب - سرعة بدء فورية', en: 'YouTube Live Stream Viewers - Instant Start' }, pricePerK: 2.50, speed: { ar: 'فوري', en: 'Instant' } }
        ]
    };

    const currentLang = document.documentElement.getAttribute('lang') || 'ar';

    // ----------------------------------------------------
    // LANGUAGE SWITCH LOGIC
    // ----------------------------------------------------
    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'ar' ? 'en' : 'ar';
            const url = new URL(window.location.href);
            url.searchParams.set('lang', nextLang);
            window.location.href = url.toString();
        });
    }

    // ----------------------------------------------------
    // LIVE PRICE CALCULATOR LOGIC
    // ----------------------------------------------------
    const calcPlatform = document.getElementById('calcPlatform');
    const calcService = document.getElementById('calcService');
    const calcQuantity = document.getElementById('calcQuantity');
    const calcTotalPrice = document.getElementById('calcTotalPrice');
    const calcSpeedVal = document.getElementById('calcSpeedVal');

    if (calcPlatform && calcService && calcQuantity) {
        // Populate services based on selected platform
        const updateServiceDropdown = () => {
            const platform = calcPlatform.value;
            const services = servicesData[platform] || [];
            
            calcService.innerHTML = '';
            services.forEach(srv => {
                const option = document.createElement('option');
                option.value = srv.id;
                option.dataset.price = srv.pricePerK;
                option.dataset.speed = srv.speed[currentLang];
                option.textContent = srv.name[currentLang] + ` ($${srv.pricePerK}/${currentLang === 'ar' ? 'ألف' : '1k'})`;
                calcService.appendChild(option);
            });
            
            calculatePrice();
        };

        // Recalculate price
        const calculatePrice = () => {
            const selectedOption = calcService.options[calcService.selectedIndex];
            if (!selectedOption) return;

            const pricePerK = parseFloat(selectedOption.dataset.price);
            const speed = selectedOption.dataset.speed;
            const quantity = parseInt(calcQuantity.value) || 0;

            const totalPrice = (quantity / 1000) * pricePerK;
            
            // Update UI
            calcTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
            calcSpeedVal.textContent = speed;
        };

        // Event Listeners
        calcPlatform.addEventListener('change', updateServiceDropdown);
        calcService.addEventListener('change', calculatePrice);
        calcQuantity.addEventListener('input', calculatePrice);

        // Initial load
        updateServiceDropdown();
    }

    // ----------------------------------------------------
    // SERVICES TAB FILTERING LOGIC
    // ----------------------------------------------------
    const tabButtons = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    if (tabButtons.length > 0 && serviceCards.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Deactivate all buttons
                tabButtons.forEach(b => b.classList.remove('active'));
                // Activate current
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                serviceCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ----------------------------------------------------
    // LIVE ORDERS SIMULATOR (DASHBOARD MOCKUP)
    // ----------------------------------------------------
    const simOrdersBody = document.getElementById('simOrdersBody');
    if (simOrdersBody) {
        const mockOrderItems = [
            { icon: 'bi-instagram', name: { ar: 'متابعين إنستغرام', en: 'Instagram Followers' }, price: '$0.89' },
            { icon: 'bi-tiktok', name: { ar: 'مشاهدات تيك توك', en: 'TikTok Views' }, price: '$0.50' },
            { icon: 'bi-youtube', name: { ar: 'مشتركين يوتيوب', en: 'YouTube Subscribers' }, price: '$18.50' },
            { icon: 'bi-telegram', name: { ar: 'أعضاء تيليجرام', en: 'Telegram Members' }, price: '$0.80' },
            { icon: 'bi-twitter-x', name: { ar: 'متابعين منصة إكس', en: 'X / Twitter Followers' }, price: '$2.00' },
            { icon: 'bi-facebook', name: { ar: 'لايكات صفحات فيسبوك', en: 'Facebook Page Likes' }, price: '$1.60' }
        ];

        let lastOrderId = 455129;

        const getStatusBadge = () => {
            const statusLabel = currentLang === 'ar' ? 'مكتمل' : 'Completed';
            return `<span class="status-badge">${statusLabel}</span>`;
        };

        const addNewSimulatedOrder = () => {
            lastOrderId += Math.floor(Math.random() * 3) + 1;
            const randomItem = mockOrderItems[Math.floor(Math.random() * mockOrderItems.length)];
            
            const newRow = document.createElement('tr');
            newRow.style.opacity = '0';
            newRow.style.transform = 'translateY(-10px)';
            newRow.style.transition = 'all 0.4s ease';

            const orderIdLabel = currentLang === 'ar' ? 'طلب #' : 'Order #';

            newRow.innerHTML = `
                <td>${orderIdLabel}${lastOrderId}</td>
                <td>
                    <div class="sim-order-plat">
                        <i class="bi ${randomItem.icon}"></i>
                        <span>${randomItem.name[currentLang]}</span>
                    </div>
                </td>
                <td class="sim-order-price">${randomItem.price}</td>
                <td class="sim-order-status">${getStatusBadge()}</td>
            `;

            // Insert at top of table
            simOrdersBody.insertBefore(newRow, simOrdersBody.firstChild);

            // Trigger animation
            setTimeout(() => {
                newRow.style.opacity = '1';
                newRow.style.transform = 'translateY(0)';
            }, 50);

            // Remove oldest row if count exceeds 4
            if (simOrdersBody.children.length > 4) {
                const lastRow = simOrdersBody.lastChild;
                lastRow.style.opacity = '0';
                lastRow.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    if (lastRow.parentNode === simOrdersBody) {
                        simOrdersBody.removeChild(lastRow);
                    }
                }, 400);
            }
        };

        // Populate initially
        for (let i = 0; i < 3; i++) {
            addNewSimulatedOrder();
        }

        // Add periodic orders
        setInterval(addNewSimulatedOrder, 4500);
    }
});
