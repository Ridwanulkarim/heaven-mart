/* ==========================================================================
   Heaven Furniture Mart - Main JavaScript Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
  console.log('Heaven Furniture Mart Luxury Studio Loaded.');
  initEstimator();
  init3DTilt();
});

/* 1. Mobile Navigation Toggle */
function toggleMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const toggleBtn = document.getElementById('mobileNavToggle');
  
  if (drawer.style.display === 'block') {
    drawer.style.display = 'none';
    if (toggleBtn) toggleBtn.classList.remove('active');
  } else {
    drawer.style.display = 'block';
    if (toggleBtn) toggleBtn.classList.add('active');
  }
}

function closeMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const toggleBtn = document.getElementById('mobileNavToggle');
  if (drawer) drawer.style.display = 'none';
  if (toggleBtn) toggleBtn.classList.remove('active');
}

const toggleBtn = document.getElementById('mobileNavToggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', toggleMobileNav);
}

/* 2. Collection Category Filter Tabs */
function switchCategory(category, element) {
  const tabs = document.querySelectorAll('.category-tabs .tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  if (element) element.classList.add('active');

  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (category === 'all') {
      card.style.display = 'block';
    } else if (card.classList.contains(category)) {
      card.style.display = 'block';
      card.classList.remove('hidden-init');
    } else {
      card.style.display = 'none';
    }
  });
}

/* 3. Consultation Modal Controllers */
function openConsultationModal(preselectedProduct = '') {
  const modal = document.getElementById('consultationModal');
  const categorySelect = document.getElementById('furnitureCategory');
  const form = document.getElementById('consultationForm');
  const successState = document.getElementById('modalSuccessState');

  if (form) form.style.display = 'block';
  if (successState) successState.classList.remove('active');

  if (preselectedProduct && categorySelect) {
    const detailsField = document.getElementById('projectDetails');
    if (detailsField) {
      detailsField.value = `I am interested in customizing the piece: ${preselectedProduct}. Please share dimensions and options.`;
    }
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeConsultationModal() {
  const modal = document.getElementById('consultationModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function closeConsultationModalOnBackdrop(event) {
  if (event.target.id === 'consultationModal') {
    closeConsultationModal();
  }
}

/* 4. Consultation Form Submission & WhatsApp Redirect */
function handleConsultationSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('clientName') ? document.getElementById('clientName').value : 'Client';
  const phone = document.getElementById('clientPhone') ? document.getElementById('clientPhone').value : 'Not provided';
  const email = document.getElementById('clientEmail') ? document.getElementById('clientEmail').value : 'Not provided';
  const category = document.getElementById('furnitureCategory') ? document.getElementById('furnitureCategory').value : 'Custom Request';
  const material = document.getElementById('preferredMaterial') ? document.getElementById('preferredMaterial').value : 'Burmese Teak';
  const details = document.getElementById('projectDetails') ? document.getElementById('projectDetails').value : 'No specific details added.';

  const form = document.getElementById('consultationForm');
  const successState = document.getElementById('modalSuccessState');
  
  if (form) form.style.display = 'none';
  if (successState) successState.classList.add('active');

  const whatsappMessage = `*New Bespoke Consultation Request*%0A%0A` +
    `*Client Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Email:* ${encodeURIComponent(email)}%0A` +
    `*Category:* ${encodeURIComponent(category)}%0A` +
    `*Preferred Material:* ${encodeURIComponent(material)}%0A` +
    `*Details:* ${encodeURIComponent(details)}`;

  const whatsappURL = `https://wa.me/8801960481983?text=${whatsappMessage}`;

  setTimeout(function() {
    window.open(whatsappURL, '_blank');
  }, 1200);
}

/* 5. Interactive Bespoke Price & Timeline Estimator Widget */
function initEstimator() {
  const estType = document.getElementById('estType');
  const estTimber = document.getElementById('estTimber');
  const estUpholstery = document.getElementById('estUpholstery');
  const estDisplayPrice = document.getElementById('estDisplayPrice');
  const estDisplayDays = document.getElementById('estDisplayDays');

  if (!estType || !estTimber || !estDisplayPrice) return;

  function calculateEstimate() {
    const basePrice = parseInt(estType.value) || 120000;
    const timberMultiplier = parseFloat(estTimber.value) || 1.0;
    const upholsteryAdd = parseInt(estUpholstery ? estUpholstery.value : 0) || 0;

    const totalPriceMin = Math.round((basePrice * timberMultiplier) + upholsteryAdd);
    const totalPriceMax = Math.round(totalPriceMin * 1.18);

    estDisplayPrice.innerText = `৳ ${totalPriceMin.toLocaleString()} - ৳ ${totalPriceMax.toLocaleString()}`;
    
    // Estimate delivery timeline
    let days = "14 – 21 Days";
    if (timberMultiplier > 1.2) days = "18 – 25 Days";
    if (estDisplayDays) estDisplayDays.innerText = days;
  }

  estType.addEventListener('change', calculateEstimate);
  estTimber.addEventListener('change', calculateEstimate);
  if (estUpholstery) estUpholstery.addEventListener('change', calculateEstimate);

  calculateEstimate();
}

function sendEstimateToWhatsApp() {
  const typeText = document.getElementById('estType') ? document.getElementById('estType').options[document.getElementById('estType').selectedIndex].text : 'Custom Furniture';
  const timberText = document.getElementById('estTimber') ? document.getElementById('estTimber').options[document.getElementById('estTimber').selectedIndex].text : 'Burmese Teak';
  const priceText = document.getElementById('estDisplayPrice') ? document.getElementById('estDisplayPrice').innerText : '৳ 120,000+';

  const msg = `*Heaven Furniture Studio — Custom Price Estimate Request*%0A%0A` +
    `*Selected Item:* ${encodeURIComponent(typeText)}%0A` +
    `*Selected Timber:* ${encodeURIComponent(timberText)}%0A` +
    `*Estimated Budget:* ${encodeURIComponent(priceText)}%0A%0A` +
    `Hello Heaven Furniture Mart, I generated this estimate on your website and would like to confirm customization options!`;

  window.open(`https://wa.me/8801960481983?text=${msg}`, '_blank');
}

/* 6. FAQ Accordion Controller */
function toggleFAQ(button) {
  const item = button.parentElement;
  const isActive = item.classList.contains('active');
  
  const allItems = document.querySelectorAll('.faq-item');
  allItems.forEach(i => i.classList.remove('active'));

  if (!isActive) {
    item.classList.add('active');
  }
}

/* 7. Interactive Swatch Visualizer Controller */
function selectSwatch(imgSrc, title, desc, element) {
  const previewImg = document.getElementById('swatchPreviewImg');
  const previewTitle = document.getElementById('swatchPreviewTitle');
  const previewDesc = document.getElementById('swatchPreviewDesc');

  if (previewImg) previewImg.src = imgSrc;
  if (previewTitle) previewTitle.innerText = title;
  if (previewDesc) previewDesc.innerText = desc;

  const btns = document.querySelectorAll('.swatch-picker-btn');
  btns.forEach(b => b.classList.remove('active'));
  if (element) element.classList.add('active');
}

/* 8. Luxury 3D Tilt & Parallax Glass Depth Controller */
function init3DTilt() {
  const tiltElements = document.querySelectorAll('.product-card, .studio-image-card, .map-card, .testimonial-card');
  
  tiltElements.forEach(card => {
    card.style.perspective = '1000px';
    card.style.transformStyle = 'preserve-3d';
    
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      
      const img = card.querySelector('img');
      if (img) {
        img.style.transform = `translateZ(20px) scale(1.04)`;
      }
    });
    
    card.addEventListener('mouseleave', function() {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease';
      
      const img = card.querySelector('img');
      if (img) {
        img.style.transform = 'translateZ(0px) scale(1)';
        img.style.transition = 'transform 0.5s ease';
      }
    });

    card.addEventListener('mouseenter', function() {
      card.style.transition = 'none';
      const img = card.querySelector('img');
      if (img) img.style.transition = 'none';
    });
  });
}

// ESC Key Listener to Close Modal
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeConsultationModal();
  }
});
