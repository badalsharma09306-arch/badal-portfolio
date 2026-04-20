document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth scrolling for navigation and inner links
    const navLinks = document.querySelectorAll('.nav-links a, .smooth-scroll');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Only affect local anchors
            if(targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if(targetSection) {
                    // Account for sticky navbar height
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Modal elements
    const letTalkBtn = document.getElementById('lets-talk-btn');
    const hireMeBtn = document.getElementById('hire-me-btn');
    const modalOverlay = document.getElementById('contact-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const contactForm = document.getElementById('contact-form');

    // Open Modal Function
    const openModal = () => {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    };

    // Close Modal Function
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    // Event Listeners for opening modal
    letTalkBtn.addEventListener('click', openModal);
    hireMeBtn.addEventListener('click', openModal);
    
    // Close Modal when clicking "x"
    closeModalBtn.addEventListener('click', closeModal);

    // Close Modal when clicking outside the modal content
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Handle Form Submission via WhatsApp
    const sendToWhatsApp = (e) => {
        e.preventDefault();
        const formObj = e.target;
        const isModal = formObj.id === 'contact-form';
        const prefix = isModal ? '' : 'page-';

        const name = document.getElementById(prefix + 'name').value.trim();
        const email = document.getElementById(prefix + 'email').value.trim();
        const message = document.getElementById(prefix + 'message').value.trim();
        
        let text = "Name: " + name + "%0aEmail: " + email;
        
        if (!isModal) {
            const phone = document.getElementById('page-phone').value.trim();
            const subject = document.getElementById('page-subject').value.trim();
            if (phone) text += "%0aPhone: " + phone;
            if (subject) text += "%0aSubject: " + subject;
        }
        
        text += "%0aMessage: " + message;

        const url = "https://wa.me/7982912342?text=" + text;
        window.open(url, "_blank");

        formObj.reset();
        if (isModal) closeModal();
    };

    if (contactForm) contactForm.addEventListener('submit', sendToWhatsApp);
    
    const onPageForm = document.getElementById('onpage-contact-form');
    if (onPageForm) onPageForm.addEventListener('submit', sendToWhatsApp);

});
