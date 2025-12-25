// Language translations
const translations = {
    en: {
        // Quotes
        quote: '"Your nails are the jewels of your hands"',

        // Navigation
        home: "Home",
        about: "About",
        services: "Services",
        portfolio: "Portfolio",
        booking: "Book Now",
        contact: "Contact",
        mybookings: "My Bookings",

        // Hero
        heroTitle: "Artistry at Your Fingertips",
        heroText: "Experience premium nail care with personalized designs that reflect your unique style. Based in Tripoli, Lebanon, I bring creativity and precision to every manicure.",
        bookBtn: "Book Appointment",
        portfolioBtn: "View Portfolio",

        // About Section
        aboutTitle: "About Me",
        aboutSubtitle: "With 1.5 years of experience in nail artistry, I specialize in creating beautiful, lasting nail designs that make you feel confident and elegant.",

        // Footer
        footerTagline: "Premium nail artistry with a focus on elegance, creativity, and client satisfaction. Based in Tripoli, Lebanon.",
        quickLinks: "Quick Links",
        contactInfo: "Contact Info",
        rights: "All Rights Reserved",

        // Booking
        bookingTitle: "Book Your Appointment",
        bookingSubtitle: "Schedule your nail care session and experience premium artistry.",

        // Contact
        contactTitle: "Get In Touch",
        contactSubtitle: "Have questions or ready to book? Reach out to me today.",

        // My Bookings Page
        myBookingsTitle: "My Bookings & Messages",
        myBookingsSubtitle: "View your submitted appointments and contact messages",
        myAppointments: "My Appointments",
        myMessages: "My Messages",
        refresh: "Refresh",
        bookAnother: "Book Another Appointment via WhatsApp",
        sendAnother: "Send Another Message via WhatsApp",
        clearData: "Clear All My Data",
        clearDataNote: "This will remove all your bookings and messages from this device only",
        noAppointments: "No appointments yet",
        noMessages: "No messages yet",
        service: "Service",
        date: "Date",
        time: "Time",
        status: "Status",
        notes: "Notes",
        actions: "Actions",
        subject: "Subject",
        message: "Message",
        totalAppointments: "Total Appointments",
        totalMessages: "Total Messages",
        pending: "Pending",
        confirmed: "Confirmed",
        completed: "Completed",
        new: "New",
        read: "Read",
        replied: "Replied",
        delete: "Delete",
        confirmDelete: "Are you sure you want to delete this?"
    },
    ar: {
        // Quotes
        quote: '"أظافرك هي مجوهرات يديك"',

        // Navigation
        home: "الرئيسية",
        about: "من أنا",
        services: "الخدمات",
        portfolio: "أعمالي",
        booking: "احجز موعد",
        contact: "اتصل بنا",
        mybookings: "حجوزاتي",

        // Hero
        heroTitle: "فن على أطراف أصابعك",
        heroText: "استمتع برعاية أظافر متميزة بتصميمات شخصية تعكس أسلوبك الفريد. مقرنا في طرابلس، لبنان، نقدم الإبداع والدقة في كل مانيكير.",
        bookBtn: "احجز موعد",
        portfolioBtn: "شاهد الأعمال",

        // About Section
        aboutTitle: "من أنا",
        aboutSubtitle: "بخبرة 1.5 سنوات في فن الأظافر، أتخصص في إنشاء تصميمات أظافر جميلة ودائمة تمنحك الثقة والأناقة.",

        // Footer
        footerTagline: "فن أظافر متميز يركز على الأناقة والإبداع ورضا العملاء. مقرنا في طرابلس، لبنان.",
        quickLinks: "روابط سريعة",
        contactInfo: "معلومات الاتصال",
        rights: "جميع الحقوق محفوظة",

        // Booking
        bookingTitle: "احجز موعدك",
        bookingSubtitle: "جدول جلسة العناية بأظافرك واستمتع بالفن المتميز.",

        // Contact
        contactTitle: "تواصل معنا",
        contactSubtitle: "هل لديك أسئلة أو مستعد للحجز؟ تواصل معنا اليوم.",

        // My Bookings Page
        myBookingsTitle: "حجوزاتي ورسائلي",
        myBookingsSubtitle: "عرض مواعيدك ورسائلك المقدمة",
        myAppointments: "مواعيدي",
        myMessages: "رسائلي",
        refresh: "تحديث",
        bookAnother: "احجز موعد آخر عبر واتساب",
        sendAnother: "أرسل رسالة أخرى عبر واتساب",
        clearData: "حذف جميع بياناتي",
        clearDataNote: "سيؤدي هذا إلى إزالة جميع حجوزاتك ورسائلك من هذا الجهاز فقط",
        noAppointments: "لا توجد مواعيد بعد",
        noMessages: "لا توجد رسائل بعد",
        service: "الخدمة",
        date: "التاريخ",
        time: "الوقت",
        status: "الحالة",
        notes: "ملاحظات",
        actions: "الإجراءات",
        subject: "الموضوع",
        message: "الرسالة",
        totalAppointments: "إجمالي المواعيد",
        totalMessages: "إجمالي الرسائل",
        pending: "قيد الانتظار",
        confirmed: "مؤكد",
        completed: "مكتمل",
        new: "جديد",
        read: "مقروء",
        replied: "تم الرد",
        delete: "حذف",
        confirmDelete: "هل أنت متأكد أنك تريد حذف هذا؟"
    }
};

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 500);
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Language Toggle
    const languageToggle = document.getElementById('languageToggle');
    const quoteElement = document.getElementById('quote');
    const body = document.body;

    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    if (savedLanguage === 'ar') {
        if (languageToggle) languageToggle.checked = true;
        body.classList.add('arabic');
        updateContent('ar');
    }

    if (languageToggle) {
        languageToggle.addEventListener('change', function () {
            body.classList.add('language-switching');

            if (this.checked) {
                setTimeout(() => {
                    body.classList.add('arabic');
                    updateContent('ar');
                    localStorage.setItem('language', 'ar');
                    setTimeout(() => body.classList.remove('language-switching'), 300);
                }, 10);
            } else {
                setTimeout(() => {
                    body.classList.remove('arabic');
                    updateContent('en');
                    localStorage.setItem('language', 'en');
                    setTimeout(() => body.classList.remove('language-switching'), 300);
                }, 10);
            }
        });
    }

    function updateContent(lang) {
        // Update quote
        if (quoteElement) {
            quoteElement.textContent = translations[lang].quote;
        }

        // Update navigation active state
        updateNavActiveState();

        // Update My Bookings page content if on that page
        if (window.location.pathname.includes('mybookings.html')) {
            updateMyBookingsContent(lang);
            loadAppointments();
            loadMessages();
        }

        // Update social media tooltips
        const whatsappTooltip = document.querySelector('.whatsapp-btn .social-tooltip');
        const instagramTooltip = document.querySelector('.instagram-btn .social-tooltip');

        if (lang === 'ar') {
            if (whatsappTooltip) whatsappTooltip.textContent = 'راسلنا على واتساب';
            if (instagramTooltip) instagramTooltip.textContent = 'تابعنا على إنستغرام';
        } else {
            if (whatsappTooltip) whatsappTooltip.textContent = 'Chat on WhatsApp';
            if (instagramTooltip) instagramTooltip.textContent = 'Follow on Instagram';
        }
    }

    function updateMyBookingsContent(lang) {
        const myBookingsTitle = document.querySelector('#mybookings .section-title h2');
        const myBookingsSubtitle = document.querySelector('#mybookings .section-title p');
        const myAppointmentsTitle = document.querySelector('#mybookings h2');
        const refreshAppointmentsBtn = document.getElementById('refreshAppointments');
        const refreshMessagesBtn = document.getElementById('refreshMessages');
        const bookAnotherBtn = document.querySelector('#mybookings a[href*="book another"]');
        const sendAnotherBtn = document.querySelector('#mybookings a[href*="another question"]');
        const clearDataBtn = document.getElementById('clearAllData');
        const clearDataNote = document.querySelector('#mybookings p:last-of-type');

        if (myBookingsTitle) myBookingsTitle.textContent = translations[lang].myBookingsTitle;
        if (myBookingsSubtitle) myBookingsSubtitle.textContent = translations[lang].myBookingsSubtitle;
        if (myAppointmentsTitle) myAppointmentsTitle.textContent = translations[lang].myAppointments;
        if (refreshAppointmentsBtn) refreshAppointmentsBtn.innerHTML = `<i class="fas fa-sync-alt"></i> ${translations[lang].refresh}`;
        if (refreshMessagesBtn) refreshMessagesBtn.innerHTML = `<i class="fas fa-sync-alt"></i> ${translations[lang].refresh}`;
        if (bookAnotherBtn) bookAnotherBtn.innerHTML = `<i class="fab fa-whatsapp"></i> ${translations[lang].bookAnother}`;
        if (sendAnotherBtn) sendAnotherBtn.innerHTML = `<i class="fab fa-whatsapp"></i> ${translations[lang].sendAnother}`;
        if (clearDataBtn) clearDataBtn.innerHTML = `<i class="fas fa-trash"></i> ${translations[lang].clearData}`;
        if (clearDataNote) clearDataNote.textContent = translations[lang].clearDataNote;
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }

    // Update active nav link based on current page
    function updateNavActiveState() {
        const currentPage = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (currentPage.includes('index.html') || currentPage === '/' || currentPage.endsWith('/')) {
                if (link.getAttribute('href') === 'index.html' || link.getAttribute('href') === '/') {
                    link.classList.add('active');
                }
            } else if (currentPage.includes('about.html') && link.getAttribute('href') === 'about.html') {
                link.classList.add('active');
            } else if (currentPage.includes('services.html') && link.getAttribute('href') === 'services.html') {
                link.classList.add('active');
            } else if (currentPage.includes('portfolio.html') && link.getAttribute('href') === 'portfolio.html') {
                link.classList.add('active');
            } else if (currentPage.includes('booking.html') && link.getAttribute('href') === 'booking.html') {
                link.classList.add('active');
            } else if (currentPage.includes('contact.html') && link.getAttribute('href') === 'contact.html') {
                link.classList.add('active');
            } else if (currentPage.includes('mybookings.html') && link.getAttribute('href') === 'mybookings.html') {
                link.classList.add('active');
            }
        });
    }

    // Call on page load
    updateNavActiveState();

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        const backToTop = document.getElementById('backToTop');

        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }

        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        }
    });

    // Back to Top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Portfolio Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0 && portfolioItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active filter button
                filterBtns.forEach(button => button.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                // Filter portfolio items
                portfolioItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Testimonial Slider
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const testimonials = document.querySelectorAll('.testimonial');
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');

    if (testimonials.length > 0) {
        let currentTestimonial = 0;

        function showTestimonial(index) {
            // Update active testimonial
            testimonials.forEach(testimonial => {
                testimonial.classList.remove('active');
            });
            testimonials[index].classList.add('active');

            // Update active dot
            if (testimonialDots.length > 0) {
                testimonialDots.forEach(dot => dot.classList.remove('active'));
                testimonialDots[index].classList.add('active');
            }

            currentTestimonial = index;
        }

        if (testimonialDots.length > 0) {
            testimonialDots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.getAttribute('data-index'));
                    showTestimonial(index);
                });
            });
        }

        if (prevTestimonialBtn) {
            prevTestimonialBtn.addEventListener('click', () => {
                let newIndex = currentTestimonial - 1;
                if (newIndex < 0) newIndex = testimonials.length - 1;
                showTestimonial(newIndex);
            });
        }

        if (nextTestimonialBtn) {
            nextTestimonialBtn.addEventListener('click', () => {
                let newIndex = currentTestimonial + 1;
                if (newIndex >= testimonials.length) newIndex = 0;
                showTestimonial(newIndex);
            });
        }

        // Auto-advance testimonials
        setInterval(() => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonials.length) newIndex = 0;
            showTestimonial(newIndex);
        }, 6000);
    }

    // Form submission with modal AND WhatsApp
    const bookingForm = document.getElementById('bookingForm');
    const contactForm = document.getElementById('contactForm');
    const confirmationModal = document.getElementById('confirmationModal');
    const modalClose = document.getElementById('modalClose');
    const modalOk = document.getElementById('modalOk');

    function showModal() {
        if (confirmationModal) {
            confirmationModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function hideModal() {
        if (confirmationModal) {
            confirmationModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // ========== BOOKING FORM SUBMISSION ==========
    if (bookingForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const appointment = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                date: document.getElementById('date').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value,
                status: 'pending',
                timestamp: new Date().toISOString(),
                id: Date.now() // Unique ID for each booking
            };

            // 1. Save to localStorage
            const appointments = JSON.parse(localStorage.getItem('userAppointments')) || [];
            appointments.push(appointment);
            localStorage.setItem('userAppointments', JSON.stringify(appointments));

            // 2. Send to WhatsApp
            sendBookingToWhatsApp(appointment);

            // 3. Show confirmation
            showModal();
            bookingForm.reset();

            // Reset min date
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
            }
        });
    }

    // ========== CONTACT FORM SUBMISSION ==========
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const message = {
                name: document.getElementById('contact-name').value,
                email: document.getElementById('contact-email').value,
                subject: document.getElementById('contact-subject').value,
                message: document.getElementById('contact-message').value,
                type: 'contact',
                status: 'new',
                timestamp: new Date().toISOString(),
                id: Date.now() // Unique ID for each message
            };

            // 1. Save to localStorage
            const messages = JSON.parse(localStorage.getItem('userMessages')) || [];
            messages.push(message);
            localStorage.setItem('userMessages', JSON.stringify(messages));

            // 2. Send to WhatsApp
            sendContactToWhatsApp(message);

            // 3. Show confirmation and reset
            showModal();
            contactForm.reset();
        });
    }

    // ========== WHATSAPP FUNCTIONS ==========
    function sendBookingToWhatsApp(appointment) {
        const phoneNumber = '96181425729';
        
        // Get current time for the booking
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const message = `🎀 *NEW BOOKING REQUEST* 🎀%0A%0A` +
                       `*Name:* ${appointment.name}%0A` +
                       `*Email:* ${appointment.email}%0A` +
                       `*Phone:* ${appointment.phone}%0A` +
                       `*Preferred Date:* ${appointment.date}%0A` +
                       `*Service:* ${appointment.service}%0A` +
                       `*Special Requests:* ${appointment.message || 'None'}%0A` +
                       `*Booking Time:* ${timeString}%0A%0A` +
                       `_Sent via Zeina's Nails Website_`;
        
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Show notification
        showWhatsAppNotification('booking');
        
        // Open WhatsApp after short delay
        setTimeout(() => {
            window.open(whatsappURL, '_blank');
        }, 1000);
    }

    function sendContactToWhatsApp(contact) {
        const phoneNumber = '96181425729';
        
        const message = `📞 *NEW CONTACT MESSAGE* 📞%0A%0A` +
                       `*From:* ${contact.name}%0A` +
                       `*Email:* ${contact.email}%0A` +
                       `*Subject:* ${contact.subject}%0A` +
                       `*Message:* ${contact.message}%0A%0A` +
                       `_Sent via Zeina's Nails Website_`;
        
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Show notification
        showWhatsAppNotification('contact');
        
        // Open WhatsApp after short delay
        setTimeout(() => {
            window.open(whatsappURL, '_blank');
        }, 1000);
    }

    function showWhatsAppNotification(type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #25D366;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 9999;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease;
        `;
        
        const isArabic = body.classList.contains('arabic');
        const text = isArabic 
            ? (type === 'booking' ? 'جاري إرسال الحجز إلى واتساب...' : 'جاري إرسال الرسالة إلى واتساب...')
            : (type === 'booking' ? 'Sending booking to WhatsApp...' : 'Sending message to WhatsApp...');
        
        notification.innerHTML = `
            <i class="fab fa-whatsapp" style="font-size: 24px;"></i>
            <div>
                <strong>${text}</strong>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ========== MY BOOKINGS FUNCTIONALITY ==========
    // Load appointments from localStorage
    function loadAppointments() {
        const appointmentsBody = document.getElementById('appointmentsBody');
        const totalAppointments = document.getElementById('totalAppointments');
        
        if (!appointmentsBody) return;
        
        const appointments = JSON.parse(localStorage.getItem('userAppointments')) || [];

        appointmentsBody.innerHTML = '';

        if (appointments.length === 0) {
            const isArabic = body.classList.contains('arabic');
            appointmentsBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px; color: #666;">
                        <i class="fas fa-calendar-plus" style="font-size: 40px; margin-bottom: 20px; display: block; color: var(--secondary);"></i>
                        ${isArabic ? 'لا توجد مواعيد بعد' : 'No appointments yet'}
                    </td>
                </tr>
            `;
        } else {
            // Display in reverse order (newest first)
            appointments.slice().reverse().forEach((appointment, index) => {
                const originalIndex = appointments.length - 1 - index;
                const date = new Date(appointment.date);
                const formattedDate = date.toLocaleDateString();
                const time = new Date(appointment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                // Truncate message if too long
                const shortMessage = appointment.message && appointment.message.length > 50 
                    ? appointment.message.substring(0, 50) + '...' 
                    : (appointment.message || 'No notes');
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${appointment.service}</td>
                    <td>${formattedDate}</td>
                    <td>${time}</td>
                    <td><span class="status ${appointment.status}">${translations[body.classList.contains('arabic') ? 'ar' : 'en'][appointment.status] || appointment.status}</span></td>
                    <td>${shortMessage}</td>
                    <td>
                        <button class="delete-btn delete-appointment-btn" data-index="${originalIndex}">
                            <i class="fas fa-trash"></i> ${translations[body.classList.contains('arabic') ? 'ar' : 'en'].delete}
                        </button>
                    </td>
                `;
                appointmentsBody.appendChild(row);
            });

            // Add event listeners to delete buttons
            document.querySelectorAll('.delete-appointment-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    deleteAppointment(index);
                });
            });
        }

        if (totalAppointments) {
            totalAppointments.textContent = appointments.length;
        }
    }

    function deleteAppointment(index) {
        const isArabic = body.classList.contains('arabic');
        if (confirm(isArabic ? 'هل أنت متأكد أنك تريد حذف هذا الموعد؟' : 'Are you sure you want to delete this appointment?')) {
            const appointments = JSON.parse(localStorage.getItem('userAppointments')) || [];
            appointments.splice(index, 1);
            localStorage.setItem('userAppointments', JSON.stringify(appointments));
            loadAppointments();
        }
    }

    // Load messages from localStorage
    function loadMessages() {
        const messagesBody = document.getElementById('messagesBody');
        const totalMessages = document.getElementById('totalMessages');
        
        if (!messagesBody) return;
        
        const messages = JSON.parse(localStorage.getItem('userMessages')) || [];

        messagesBody.innerHTML = '';

        if (messages.length === 0) {
            const isArabic = body.classList.contains('arabic');
            messagesBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 40px; color: #666;">
                        <i class="fas fa-inbox" style="font-size: 40px; margin-bottom: 20px; display: block; color: var(--secondary);"></i>
                        ${isArabic ? 'لا توجد رسائل بعد' : 'No messages yet'}
                    </td>
                </tr>
            `;
        } else {
            // Display in reverse order (newest first)
            messages.slice().reverse().forEach((message, index) => {
                const originalIndex = messages.length - 1 - index;
                const date = new Date(message.timestamp);
                const formattedDate = date.toLocaleDateString();
                
                // Truncate message if too long
                const shortMessage = message.message.length > 100 
                    ? message.message.substring(0, 100) + '...' 
                    : message.message;
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${message.subject}</td>
                    <td style="max-width: 300px; white-space: normal;">${shortMessage}</td>
                    <td>${formattedDate}</td>
                    <td><span class="status ${message.status}">${translations[body.classList.contains('arabic') ? 'ar' : 'en'][message.status] || message.status}</span></td>
                    <td>
                        <button class="delete-btn delete-message-btn" data-index="${originalIndex}">
                            <i class="fas fa-trash"></i> ${translations[body.classList.contains('arabic') ? 'ar' : 'en'].delete}
                        </button>
                    </td>
                `;
                messagesBody.appendChild(row);
            });

            // Add event listeners to delete buttons
            document.querySelectorAll('.delete-message-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    deleteMessage(index);
                });
            });
        }

        if (totalMessages) {
            totalMessages.textContent = messages.length;
        }
    }

    function deleteMessage(index) {
        const isArabic = body.classList.contains('arabic');
        if (confirm(isArabic ? 'هل أنت متأكد أنك تريد حذف هذه الرسالة؟' : 'Are you sure you want to delete this message?')) {
            const messages = JSON.parse(localStorage.getItem('userMessages')) || [];
            messages.splice(index, 1);
            localStorage.setItem('userMessages', JSON.stringify(messages));
            loadMessages();
        }
    }

    // Clear all data
    const clearAllDataBtn = document.getElementById('clearAllData');
    if (clearAllDataBtn) {
        clearAllDataBtn.addEventListener('click', () => {
            const isArabic = body.classList.contains('arabic');
            if (confirm(isArabic ? 'هل أنت متأكد أنك تريد حذف جميع بياناتك؟ لا يمكن التراجع عن هذا الإجراء.' : 'Are you sure you want to delete all your data? This cannot be undone.')) {
                localStorage.removeItem('userAppointments');
                localStorage.removeItem('userMessages');
                loadAppointments();
                loadMessages();
                
                // Show confirmation
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: var(--accent);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 10px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    animation: slideIn 0.3s ease;
                `;
                
                notification.innerHTML = `
                    <i class="fas fa-check-circle" style="font-size: 24px;"></i>
                    <div>
                        <strong>${isArabic ? 'تم حذف جميع البيانات' : 'All data cleared successfully'}</strong>
                    </div>
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }, 3000);
            }
        });
    }

    // Refresh buttons
    const refreshAppointmentsBtn = document.getElementById('refreshAppointments');
    const refreshMessagesBtn = document.getElementById('refreshMessages');

    if (refreshAppointmentsBtn) {
        refreshAppointmentsBtn.addEventListener('click', loadAppointments);
    }

    if (refreshMessagesBtn) {
        refreshMessagesBtn.addEventListener('click', loadMessages);
    }

    // Modal event listeners
    if (modalClose) {
        modalClose.addEventListener('click', hideModal);
    }

    if (modalOk) {
        modalOk.addEventListener('click', hideModal);
    }

    // Close modal when clicking outside
    if (confirmationModal) {
        confirmationModal.addEventListener('click', (e) => {
            if (e.target === confirmationModal) {
                hideModal();
            }
        });
    }

    // Set current year in footer
    const currentYear = document.getElementById('currentYear');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Initialize with some portfolio animation
    const stats = document.querySelectorAll('.stat h4');
    if (stats.length > 0) {
        stats.forEach(stat => {
            const text = stat.textContent;
            const target = parseInt(text.replace(/[^0-9]/g, ''));
            if (!isNaN(target)) {
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + (text.includes('+') ? '+' : '');
                }, 30);
            }
        });
    }

    // Load data if on My Bookings page
    if (window.location.pathname.includes('mybookings.html')) {
        loadAppointments();
        loadMessages();
    }
});