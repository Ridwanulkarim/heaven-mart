/* ==========================================================================
   Heaven Furniture Mart - Main JavaScript Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
  console.log('Heaven Furniture Mart Luxury Studio Loaded.');
});

/* 1. Mobile Navigation Toggle */
function toggleMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const toggleBtn = document.getElementById('mobileNavToggle');
  
  if (drawer.style.display === 'block') {
    drawer.style.display = 'none';
    toggleBtn.classList.remove('active');
  } else {
    drawer.style.display = 'block';
    toggleBtn.classList.add('active');
  }
}

function closeMobileNav() {
  const drawer = document.getElementById('mobileNavDrawer');
  const toggleBtn = document.getElementById('mobileNavToggle');
  drawer.style.display = 'none';
  if (toggleBtn) toggleBtn.classList.remove('active');
}

const toggleBtn = document.getElementById('mobileNavToggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', toggleMobileNav);
}

/* 2. Collection Category Filter Tabs */
function switchCategory(category, element) {
  // Update Tab Button Active States
  const tabs = document.querySelectorAll('.category-tabs .tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));
  if (element) element.classList.add('active');

  // Filter Product Cards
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

  const name = document.getElementById('clientName').value;
  const phone = document.getElementById('clientPhone').value;
  const email = document.getElementById('clientEmail').value || 'Not provided';
  const category = document.getElementById('furnitureCategory').value;
  const material = document.getElementById('preferredMaterial').value;
  const details = document.getElementById('projectDetails').value || 'No specific details added.';

  // Show Success UI State
  const form = document.getElementById('consultationForm');
  const successState = document.getElementById('modalSuccessState');
  
  if (form) form.style.display = 'none';
  if (successState) successState.classList.add('active');

  // Format WhatsApp Message
  const whatsappMessage = `*New Bespoke Consultation Request*%0A%0A` +
    `*Client Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Email:* ${encodeURIComponent(email)}%0A` +
    `*Category:* ${encodeURIComponent(category)}%0A` +
    `*Preferred Material:* ${encodeURIComponent(material)}%0A` +
    `*Details:* ${encodeURIComponent(details)}`;

  const whatsappURL = `https://wa.me/8801960481983?text=${whatsappMessage}`;

  // Redirect to WhatsApp after brief delay
  setTimeout(function() {
    window.open(whatsappURL, '_blank');
  }, 1200);
}

// ESC Key Listener to Close Modal
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeConsultationModal();
  }
});
