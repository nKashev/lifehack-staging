// Footer Widget for LifeHack Software
(function() {
    'use strict';
    
    // Create footer HTML
    const footerHTML = `
        <!-- Footer -->
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col">
                        <h4>LifeHack Software</h4>
                        <p>Your reliable partner for software solutions and digital marketing.</p>
                    </div>
                    <div class="footer-col">
                        <h4>Navigation</h4>
                        <ul>
                            <li><a href="/en/about/" data-page="about">About</a></li>
                            <li><a href="/en/services/" data-page="services">Services</a></li>
                            <!-- <li><a href="/en/portfolio/" data-page="portfolio">Portfolio</a></li>
                            <li><a href="/en/blog/" data-page="blog">Blog</a></li> -->
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Contacts</h4>
                        <ul>
                            <li><a href="tel:+359899807751">+359 89 980 7751</a></li>
                            <li><a href="mailto:office@lifehacksoftware.com">office@lifehacksoftware.com</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Legal information</h4>
                        <ul>
                            <li><a href="/en/privacy/" data-page="privacy">Privacy Policy</a></li>
                            <li><a href="/en/terms/" data-page="terms">Terms and Conditions</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <div class="social-links">
                        <a href="https://www.linkedin.com/company/lifehack-software" target="_blank" aria-label="LinkedIn">
                            <svg class="lh-icon lh-icon-xl" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0077B5"/><path fill="#fff" d="M5.3 9.3h2.9V19H5.3zM6.8 4.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9.3h2.8v1.3h.1c.4-.7 1.4-1.5 2.8-1.5 3 0 3.5 2 3.5 4.5V19h-2.9v-4.8c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V19H10z"/></svg>
                        </a>
                    </div>
                    <p>&nbsp;</p>
                    <p>&copy; 2025<span id="current-year"></span> LifeHack Software. All rights reserved.</p>
                    <p>&nbsp;</p>
                </div>
            </div>
        </footer>
		<div id="lh-notice" class="lh-notice">
  				<div class="lh-notice-content">
    
    			<div class="lh-notice-text">
      				We use cookies to analyze and improve our service.
      				<a href="/en/privacy/" style="color: var(--primary);">Learn more</a>
    			</div>

    			<div class="lh-notice-actions">
      				<button class="lh-notice-btn accept" onclick="acceptCookies()">I accept</button>
      				<button class="lh-notice-btn reject" onclick="rejectCookies()">I decline</button>
    			</div>

  			</div>
		</div>
    `;
    
    // Create schema.org structured data
	const schemaHTML = `
<!-- JSON-LD Structured Data -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://lifehacksoftware.com/#organization",
  "inLanguage": "en",
  "name": "LifeHack Software",
  "url": "https://lifehacksoftware.com/en/",
  "logo": "https://lifehacksoftware.com/assets/images/logo_no_bg.png",
  "description": "LifeHack Software provides software development, QA testing, SEO optimization, and digital marketing for business clients.",
  "sameAs": [
    "https://www.linkedin.com/company/lifehack-software"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "telephone": "+359899807751",
    "email": "office@lifehacksoftware.com",
    "areaServed": "BG",
    "availableLanguage": ["bg", "en"]
  }
}
</script>
    `;
    
    // Initialize footer when DOM is ready
    function initFooter() {
        // Insert footer at the end of body
        if (document.querySelector('footer.footer')) return; // rendered by Jekyll include
        document.body.insertAdjacentHTML('beforeend', footerHTML);
        document.body.insertAdjacentHTML('beforeend', schemaHTML);
        
        // Update copyright year
        const yearSpan = document.getElementById('current-year');
        const currentYear = new Date().getFullYear();
        if (currentYear > 2025) {
            yearSpan.textContent = '–' + currentYear;
        }
    }
    
    // Initialize when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFooter);
    } else {
        initFooter();
    }

})();






