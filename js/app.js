/**
 * Dark War Studio — Main Application Controller
 * Handles UI interactions, state management, and coordinates all modules.
 */

class DarkWarStudio {
  constructor() {
    this.currentView = 'studio';
    this.currentTemplate = 'equipment-staging';
    this.zoomLevel = 1;
    this.minZoom = 0.3;
    this.maxZoom = 2;
    this.uploadedImage = null;
    this.formData = this.getDefaultFormData();
    
    this.init();
  }

  init() {
    this.bindEvents();
    this.initializeLucide();
    this.loadTemplate(this.currentTemplate);
    this.renderCanvas();
    this.setupGallery();
    this.setupAnimations();
  }

  // ========== EVENT BINDING ==========
  bindEvents() {
    // Navigation tabs
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => this.switchView(e.currentTarget.dataset.tab));
    });

    // Mobile menu toggle
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => this.toggleMobileMenu());

    // Template selector
    document.getElementById('presetTemplateSelect')?.addEventListener('change', (e) => {
      this.loadTemplate(e.target.value);
    });

    // Canvas controls
    document.getElementById('zoomInBtn')?.addEventListener('click', () => this.adjustZoom(0.1));
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => this.adjustZoom(-0.1));
    document.getElementById('renderCanvasBtn')?.addEventListener('click', () => this.renderCanvas());
    document.getElementById('resetStudioBtn')?.addEventListener('click', () => this.resetToDefaults());

    // Export buttons
    document.getElementById('downloadPngBtn')?.addEventListener('click', () => this.exportPNG());
    document.getElementById('quickExportBtn')?.addEventListener('click', () => this.exportPNG());
    document.getElementById('copyGuideDataBtn')?.addEventListener('click', () => this.copyLayoutJSON());

    // Accordion toggles
    document.querySelectorAll('.accordion-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => this.toggleAccordion(e.currentTarget));
    });

    // Form inputs - live update
    const formInputs = document.querySelectorAll('#view-studio input, #view-studio textarea, #view-studio select');
    formInputs.forEach(input => {
      input.addEventListener('input', (e) => this.handleFormInput(e.target));
      input.addEventListener('change', (e) => this.handleFormInput(e.target));
    });

    // Image upload
    document.getElementById('inputImageFile')?.addEventListener('change', (e) => this.handleImageUpload(e));
    document.getElementById('clearImageBtn')?.addEventListener('click', () => this.clearUploadedImage());

    // Gallery filters
    document.querySelectorAll('.filter-chip').forEach(btn => {
      btn.addEventListener('click', (e) => this.filterGallery(e.currentTarget.dataset.filter));
    });

    // Gallery load buttons
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('load-guide-btn')) {
        this.loadGuideToStudio(e.target.dataset.template);
      }
    });

    // Database swap calculator
    document.getElementById('calcSwapBtn')?.addEventListener('click', () => this.calculateSwap());
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('load-hero-preset-btn')) {
        this.loadHeroPreset(e.target.dataset.hero);
      }
    });

    // Modal
    document.getElementById('closeModalBtn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('imageModal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.closeModal();
    });
    document.getElementById('modalLoadStudioBtn')?.addEventListener('click', () => {
      this.loadGuideToStudio(this.modalTemplateId);
      this.closeModal();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));

    // Window resize
    window.addEventListener('resize', () => this.onResize());
  }

  // ========== INITIALIZATION ==========
  initializeLucide() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  getDefaultFormData() {
    return {
      gameMarkLeft: 'DARK WAR',
      gameMarkRight: 'SURVIVAL',
      mainTitle: 'WHAT IS STAGING? (STAR UP)',
      subtitle: 'Understanding Equipment Tier Upgrades & Multipliers',
      leftCaption: 'EQUIPMENT STAGING OVERVIEW',
      panel1: 'Staging increases base stat scaling by converting duplicate blueprints into star tiers. Each star adds +15% total attributes.',
      panel2: 'Focus staging on Weapon and Armor first. Stat bonuses compound linearly per tier level.',
      statBoost: '+28.4% ATK & DEF MULTIPLIER',
      takeawayTitle: 'KEY TAKEAWAY',
      takeawayText: 'Always prioritize staging S-Tier heroes before upgrading secondary A-Tier equipment.',
      warningText: 'IMPORTANT: Staging resets equipment level to 1, but retains all spent blueprint resources!',
      watermark: '541 • PRIMΣ'
    };
  }

  // ========== VIEW MANAGEMENT ==========
  switchView(viewId) {
    // Update nav buttons
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === viewId);
    });

    // Update view panels
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `view-${viewId}`);
      panel.classList.toggle('hidden', panel.id !== `view-${viewId}`);
    });

    this.currentView = viewId;
    this.closeMobileMenu();

    // Re-initialize icons for new view
    this.initializeLucide();

    // Trigger view-specific setup
    if (viewId === 'gallery') this.refreshGallery();
    if (viewId === 'styleguide') this.animateStyleGuide();
  }

  toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
  }

  closeMobileMenu() {
    document.getElementById('mobileMenu')?.classList.add('hidden');
  }

  // ========== TEMPLATE MANAGEMENT ==========
  loadTemplate(templateId) {
    if (templateId === 'custom') {
      this.resetToDefaults();
      return;
    }

    const template = DW_TEMPLATES[templateId];
    if (!template) return;

    this.currentTemplate = templateId;
    this.formData = { ...template };

    // Update form fields
    this.populateFormFields(template);
    
    // Update canvas
    this.renderCanvas();

    // Show toast notification
    this.showToast(`Loaded: ${template.name}`, 'success');
  }

  populateFormFields(data) {
    const fieldMap = {
      'inputGameMarkLeft': 'gameMarkLeft',
      'inputGameMarkRight': 'gameMarkRight',
      'inputMainTitle': 'mainTitle',
      'inputSubtitle': 'subtitle',
      'inputLeftCaption': 'leftCaption',
      'inputPanel1': 'panel1',
      'inputPanel2': 'panel2',
      'inputStatBoost': 'statBoost',
      'inputTakeawayTitle': 'takeawayTitle',
      'inputTakeawayText': 'takeawayText',
      'inputWarningText': 'warningText',
      'inputWatermark': 'watermark'
    };

    Object.entries(fieldMap).forEach(([elementId, dataKey]) => {
      const el = document.getElementById(elementId);
      if (el && data[dataKey] !== undefined) {
        el.value = data[dataKey];
      }
    });

    // Update template selector
    const select = document.getElementById('presetTemplateSelect');
    if (select) select.value = this.currentTemplate;
  }

  handleFormInput(input) {
    const fieldMap = {
      'inputGameMarkLeft': 'gameMarkLeft',
      'inputGameMarkRight': 'gameMarkRight',
      'inputMainTitle': 'mainTitle',
      'inputSubtitle': 'subtitle',
      'inputLeftCaption': 'leftCaption',
      'inputPanel1': 'panel1',
      'inputPanel2': 'panel2',
      'inputStatBoost': 'statBoost',
      'inputTakeawayTitle': 'takeawayTitle',
      'inputTakeawayText': 'takeawayText',
      'inputWarningText': 'warningText'
    };

    const key = fieldMap[input.id];
    if (key) {
      this.formData[key] = input.value;
      this.renderCanvas();
    }
  }

  resetToDefaults() {
    this.formData = this.getDefaultFormData();
    this.currentTemplate = 'custom';
    this.populateFormFields(this.formData);
    document.getElementById('presetTemplateSelect').value = 'custom';
    this.clearUploadedImage();
    this.renderCanvas();
    this.showToast('Reset to default template', 'info');
  }

  // ========== CANVAS RENDERING ==========
  renderCanvas() {
    if (window.canvasRenderer) {
      window.canvasRenderer.render(this.formData);
    }
  }

  adjustZoom(delta) {
    this.zoomLevel = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoomLevel + delta));
    this.updateZoomDisplay();
    this.applyCanvasZoom();
  }

  updateZoomDisplay() {
    const zoomText = document.getElementById('zoomLevelText');
    if (zoomText) {
      zoomText.textContent = `${Math.round(this.zoomLevel * 100)}%`;
    }
  }

  applyCanvasZoom() {
    const wrapper = document.querySelector('.canvas-wrapper');
    if (wrapper) {
      wrapper.style.transform = `scale(${this.zoomLevel})`;
      wrapper.style.transformOrigin = 'center top';
    }
  }

  onResize() {
    // Handle responsive canvas scaling
    this.applyCanvasZoom();
  }

  // ========== IMAGE UPLOAD ==========
  handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.showToast('Please select an image file', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        this.uploadedImage = img;
        if (window.canvasRenderer) {
          window.canvasRenderer.setUploadedImage(img);
        }
        this.renderCanvas();
        this.showToast('Screenshot uploaded successfully', 'success');
      };
      img.onerror = () => {
        this.showToast('Failed to load image', 'error');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  clearUploadedImage() {
    this.uploadedImage = null;
    if (window.canvasRenderer) {
      window.canvasRenderer.clearUploadedImage();
    }
    document.getElementById('inputImageFile').value = '';
    this.renderCanvas();
    this.showToast('Screenshot cleared', 'info');
  }

  // ========== EXPORT FUNCTIONS ==========
  exportPNG() {
    const canvas = document.getElementById('guideCanvas');
    if (!canvas) return;

    // Create high-res export (2x for crisp display)
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = 1254 * 2;
    exportCanvas.height = 1254 * 2;
    const ctx = exportCanvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.drawImage(canvas, 0, 0);

    exportCanvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dark-war-guide-${this.currentTemplate}-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast('Guide exported as PNG (2508×2508)', 'success');
    }, 'image/png', 1.0);
  }

  copyLayoutJSON() {
    const data = {
      template: this.currentTemplate,
      timestamp: new Date().toISOString(),
      version: '1.0',
      data: this.formData
    };

    navigator.clipboard.writeText(JSON.stringify(data, null, 2))
      .then(() => this.showToast('Layout JSON copied to clipboard', 'success'))
      .catch(() => this.showToast('Failed to copy', 'error'));
  }

  // ========== GALLERY ==========
  setupGallery() {
    this.refreshGallery();
  }

  refreshGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    const activeFilter = document.querySelector('.filter-chip.active')?.dataset.filter || 'all';
    const templates = Object.values(DW_TEMPLATES).filter(t => 
      activeFilter === 'all' || t.category === activeFilter
    );

    grid.innerHTML = templates.map(template => this.createGalleryCard(template)).join('');
    this.initializeLucide();

    // Animate cards in
    this.animateGalleryCards();
  }

  createGalleryCard(template) {
    return `
      <article class="dw-card group overflow-hidden rounded-2xl cursor-pointer" data-template="${template.id}">
        <div class="aspect-square relative overflow-hidden bg-dw-navyDark">
          <img 
            src="${template.referenceImage}" 
            alt="${template.name}" 
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1254 1254%22%3E%3Crect fill=%22%23071827%22 width=%221254%22 height=%221254%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%232A3F55%22 font-size=%2224%22%3E${template.name}%3C/text%3E%3C/svg%3E'"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-dw-navyDark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button class="load-guide-btn w-full bg-gradient-to-r from-dw-gold to-dw-goldDark text-dw-navyDark font-black py-2.5 rounded-lg uppercase text-xs tracking-wider transition-all shadow-md flex items-center justify-center gap-2" data-template="${template.id}">
              <i data-lucide="edit" class="w-4 h-4"></i> Edit in Studio
            </button>
          </div>
        </div>
        <div class="p-4 space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-dw-navyDark border border-dw-border/60 text-slate-400">${template.category.toUpperCase()}</span>
          </div>
          <h4 class="font-bold text-white text-sm font-condensed tracking-wide line-clamp-1">${template.name}</h4>
          <p class="text-[11px] text-slate-400 line-clamp-2">${template.description}</p>
        </div>
      </article>
    `;
  }

  animateGalleryCards() {
    const cards = document.querySelectorAll('#galleryGrid .dw-card');
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 50);
    });
  }

  filterGallery(filter) {
    document.querySelectorAll('.filter-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    this.refreshGallery();
  }

  loadGuideToStudio(templateId) {
    this.switchView('studio');
    this.loadTemplate(templateId);
    
    // Scroll to studio
    document.getElementById('view-studio')?.scrollIntoView({ behavior: 'smooth' });
  }

  // ========== DATABASE ==========
  calculateSwap() {
    const source = document.getElementById('dbSourceHero')?.value;
    const target = document.getElementById('dbTargetHero')?.value;
    const resultEl = document.getElementById('swapCalcResult');

    if (!source || !target || !resultEl) return;

    if (source === target) {
      resultEl.innerHTML = `
        <span class="text-dw-redBright font-bold">Error:</span> Source and target heroes cannot be the same.
      `;
      return;
    }

    const swapData = this.getSwapData(source, target);
    resultEl.innerHTML = swapData;
    this.showToast('Swap eligibility calculated', 'success');
  }

  getSwapData(source, target) {
    const swapRules = {
      'catherine-rex': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      },
      'catherine-valkyrie': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      },
      'rex-catherine': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      },
      'rex-valkyrie': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      },
      'valkyrie-catherine': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      },
      'valkyrie-rex': {
        eligible: true,
        cost: '1,000 Swap Scrolls',
        preserves: ['Tier Level', 'Enhancement Gems', 'Star Rating'],
        requirements: ['Both heroes unequipped from battle squad', 'Event window active', 'Target weapon rank ≤ Source rank']
      }
    };

    const key = `${source}-${target}`;
    const data = swapRules[key] || { eligible: false, reason: 'Incompatible hero pair' };

    if (!data.eligible) {
      return `<span class="text-dw-redBright font-bold">Not Eligible:</span> ${data.reason}`;
    }

    return `
      <div class="space-y-2">
        <div class="flex items-center gap-2 text-dw-lime font-bold">
          <i data-lucide="check-circle" class="w-4 h-4"></i> Swap Eligible
        </div>
        <div class="text-xs text-slate-300">
          <span class="text-dw-gold font-bold">Cost:</span> ${data.cost}
        </div>
        <div class="text-xs text-slate-300">
          <span class="text-dw-gold font-bold">Preserves:</span> ${data.preserves.join(', ')}
        </div>
        <div class="text-xs text-slate-300">
          <span class="text-dw-gold font-bold">Requirements:</span>
          <ul class="list-disc list-inside mt-1 space-y-0.5">
            ${data.requirements.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  loadHeroPreset(hero) {
    const presets = {
      'catherine': 'equipment-priority',
      'rex': 'equipment-priority',
      'valkyrie': 'equipment-priority',
      'shadowblade': 'equipment-priority'
    };

    this.switchView('studio');
    this.loadTemplate(presets[hero]);
    this.showToast(`Loaded ${hero.charAt(0).toUpperCase() + hero.slice(1)} priority guide`, 'success');
  }

  // ========== ACCORDION ==========
  toggleAccordion(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('.accordion-icon');
    const isOpen = !content.classList.contains('collapsed');

    // Close all other accordions in the same container
    button.closest('.bg-dw-navy\\/90')?.querySelectorAll('.accordion-content').forEach(c => {
      if (c !== content) {
        c.classList.add('collapsed');
        c.previousElementSibling?.querySelector('.accordion-icon')?.style.transform = 'rotate(0deg)';
      }
    });

    // Toggle current
    content.classList.toggle('collapsed', isOpen);
    if (icon) {
      icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    }
    button.classList.toggle('active', !isOpen);
  }

  // ========== MODAL ==========
  openModal(templateId) {
    const template = DW_TEMPLATES[templateId];
    if (!template) return;

    this.modalTemplateId = templateId;
    
    document.getElementById('modalTitle').textContent = template.name;
    document.getElementById('modalImage').src = template.referenceImage;
    document.getElementById('modalDescription').textContent = template.description;
    
    document.getElementById('imageModal').classList.remove('hidden');
    document.getElementById('imageModal').classList.add('flex');
    document.body.style.overflow = 'hidden';
    this.initializeLucide();
  }

  closeModal() {
    document.getElementById('imageModal')?.classList.add('hidden');
    document.getElementById('imageModal')?.classList.remove('flex');
    document.body.style.overflow = '';
  }

  // ========== ANIMATIONS ==========
  setupAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.dw-card, .view-panel > div').forEach(el => {
      observer.observe(el);
    });

    // Add entrance animation to studio sections
    this.animateStudioEntrance();
  }

  animateStudioEntrance() {
    const sections = document.querySelectorAll('#view-studio .bg-dw-navy\\/90, #view-studio .lg\\:col-span-7 > div');
    sections.forEach((section, index) => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(20px)';
      setTimeout(() => {
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }, 100 + index * 80);
    });
  }

  animateStyleGuide() {
    const colorCards = document.querySelectorAll('#view-styleguide .grid > div');
    colorCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.9)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, index * 40);
    });
  }

  // ========== KEYBOARD SHORTCUTS ==========
  handleKeyboard(e) {
    // Ctrl/Cmd + E = Export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
      e.preventDefault();
      this.exportPNG();
    }
    // Ctrl/Cmd + S = Save JSON
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      this.copyLayoutJSON();
    }
    // Escape = Close modal
    if (e.key === 'Escape') {
      this.closeModal();
      this.closeMobileMenu();
    }
    // Number keys 1-4 = Switch views
    if (e.key >= '1' && e.key <= '4' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const views = ['studio', 'gallery', 'database', 'styleguide'];
      const idx = parseInt(e.key) - 1;
      if (views[idx]) this.switchView(views[idx]);
    }
  }

  // ========== TOAST NOTIFICATIONS ==========
  showToast(message, type = 'info') {
    // Remove existing toasts
    const existing = document.querySelector('.dw-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `dw-toast fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md border animate-slide-in transform transition-all`;
    
    const colors = {
      success: 'bg-dw-navy border-dw-lime/50 text-dw-lime',
      error: 'bg-dw-navy border-dw-red/50 text-dw-redBright',
      info: 'bg-dw-navy border-dw-gold/50 text-dw-gold',
      warning: 'bg-dw-navy border-dw-goldDark/50 text-dw-goldDark'
    };

    const icons = {
      success: 'check-circle',
      error: 'alert-circle',
      info: 'info',
      warning: 'alert-triangle'
    };

    toast.classList.add(...colors[type].split(' '));
    toast.innerHTML = `
      <i data-lucide="${icons[type]}" class="w-5 h-5 flex-shrink-0"></i>
      <span class="text-sm font-semibold">${message}</span>
    `;

    document.body.appendChild(toast);
    this.initializeLucide();

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });

    // Auto remove
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.darkWarStudio = new DarkWarStudio();
  
  // Initialize canvas renderer
  window.canvasRenderer = new DWCanvasRenderer('guideCanvas');
  
  // Initial render
  window.canvasRenderer.render(window.darkWarStudio.formData);
});

// Add toast animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slide-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-in { animation: slide-in 0.3s ease-out; }
  .dw-toast { opacity: 0; transform: translateY(20px); }
  .animate-in { animation: fadeInUp 0.6s ease-out forwards; }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);