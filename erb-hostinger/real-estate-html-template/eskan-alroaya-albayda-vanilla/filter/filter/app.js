(function () {
  'use strict';

  // Data
  const residentialTypes = [
    'شقة', 'فیلا', 'دور', 'عمارة سكنية', 'ارض سكنية', 'استراحة', 'شاليه', 'غرفة', 'تاون هاوس'
  ];
  const commercialTypes = [
    'تجاري', 'مكتب', 'محل', 'مستودع', 'أرض تجارية', 'معرض'
  ];

  const state = {
    intent: 'sale',
    location: '',
    types: new Set(),
    bedrooms: 0,
    bathrooms: 0,
    areaMin: '',
    areaMax: '',
    priceMin: '',
    priceMax: ''
  };

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Populate type options
  function renderTypeOptions(container, items) {
    container.innerHTML = '';
    items.forEach((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-tile';
      btn.textContent = label;
      btn.setAttribute('data-value', label);
      btn.addEventListener('click', () => {
        if (state.types.has(label)) {
          state.types.delete(label);
          btn.classList.remove('is-selected');
        } else {
          state.types.add(label);
          btn.classList.add('is-selected');
        }
      });
      container.appendChild(btn);
    });
  }

  function setupTabs() {
    const tabBtns = $$('.dropdown__tab');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const panelName = btn.getAttribute('data-tab');
        $$('.dropdown__panel').forEach((p) => p.classList.remove('is-active'));
        $(`.dropdown__panel[data-panel="${panelName}"]`).classList.add('is-active');
      });
    });
  }

  function setupCounters() {
    $$('.icon-btn[data-counter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-counter');
        const step = Number(btn.getAttribute('data-step'));
        const out = document.getElementById(key);
        const current = Number(out.getAttribute('data-value'));
        const next = Math.max(0, current + step);
        out.textContent = String(next);
        out.setAttribute('data-value', String(next));
        state[key] = next;
      });
    });
  }

  function setupRanges() {
    $('#areaMin').addEventListener('input', (e) => state.areaMin = e.target.value);
    $('#areaMax').addEventListener('input', (e) => state.areaMax = e.target.value);
    $('#priceMin').addEventListener('input', (e) => state.priceMin = e.target.value);
    $('#priceMax').addEventListener('input', (e) => state.priceMax = e.target.value);
  }

  function setupIntent() {
    const buttons = $$('.segment__btn');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      state.intent = b.getAttribute('data-value');
    }));
  }

  function setupDropdowns() {
    // open/close management
    $$('.chip.has-dropdown').forEach((chip) => {
      const btn = chip.querySelector('.chip__button');
      const dd = $('#' + chip.getAttribute('data-dropdown'));
      function closeAll() {
        $$('.chip.has-dropdown').forEach((c) => c.classList.remove('open'));
      }
      btn.addEventListener('click', () => {
        const isOpen = chip.classList.contains('open');
        closeAll();
        chip.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
      // footer actions
      dd.querySelector('[data-action="reset"]').addEventListener('click', () => {
        if (dd.id === 'typeDropdown') {
          state.types.clear();
          $$('#' + dd.id + ' .option-tile').forEach((n) => n.classList.remove('is-selected'));
        }
        if (dd.id === 'roomsDropdown') {
          state.bedrooms = 0; state.bathrooms = 0;
          $('#bedrooms').textContent = '0';
          $('#bathrooms').textContent = '0';
          $('#bedrooms').setAttribute('data-value', '0');
          $('#bathrooms').setAttribute('data-value', '0');
        }
        if (dd.id === 'areaDropdown') {
          state.areaMin = state.areaMax = '';
          $('#areaMin').value = '';
          $('#areaMax').value = '';
        }
        if (dd.id === 'priceDropdown') {
          state.priceMin = state.priceMax = '';
          $('#priceMin').value = '';
          $('#priceMax').value = '';
        }
      });
      dd.querySelector('[data-action="apply"]').addEventListener('click', () => {
        chip.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        // update chip label summaries
        if (dd.id === 'typeDropdown') {
          btn.childNodes[0].nodeValue = state.types.size ? Array.from(state.types).join(', ') : 'سكني';
        }
        if (dd.id === 'roomsDropdown') {
          const label = `${state.bedrooms || 0} غرفة & ${state.bathrooms || 0} دورة مياه`;
          btn.childNodes[0].nodeValue = label;
        }
        if (dd.id === 'areaDropdown') {
          const label = state.areaMin || state.areaMax ? `المساحة ${state.areaMin || 0} - ${state.areaMax || '∞'} م2` : 'المساحة (م2)';
          btn.childNodes[0].nodeValue = label;
        }
        if (dd.id === 'priceDropdown') {
          const label = state.priceMin || state.priceMax ? `السعر ${state.priceMin || 0} - ${state.priceMax || '∞'}` : 'السعر (⃁)';
          btn.childNodes[0].nodeValue = label;
        }
      });
    });

    // close on outside click
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target.closest('.chip.has-dropdown')) {
        $$('.chip.has-dropdown').forEach((c) => c.classList.remove('open'));
      }
    });
  }

  function setupSearch() {
    $('#locationInput').addEventListener('input', (e) => state.location = e.target.value);
    $('#searchBtn').addEventListener('click', () => {
      // For demo: log the current state
      console.log('Searching with:', {
        ...state,
        types: Array.from(state.types)
      });
      alert('تم تحديث الفلتر. راجع وحدة التحكم للمخرجات التجريبية.');
    });
  }

  function setupLocate() {
    const btn = $('#locateBtn');
    if (!navigator.geolocation) return;
    btn.addEventListener('click', () => {
      navigator.geolocation.getCurrentPosition((pos) => {
        console.log('Location:', pos.coords);
        btn.textContent = 'جارٍ تحديد موقعك…';
        setTimeout(() => { btn.textContent = 'تم'; }, 800);
      }, () => {
        alert('تعذر الوصول إلى الموقع. تحقق من الصلاحيات.');
      });
    });
  }

  // Init
  function init() {
    renderTypeOptions($('#residentialTypeOptions'), residentialTypes);
    renderTypeOptions($('#commercialTypeOptions'), commercialTypes);
    setupTabs();
    setupCounters();
    setupRanges();
    setupIntent();
    setupDropdowns();
    setupSearch();
    setupLocate();
  }

  document.addEventListener('DOMContentLoaded', init);
})();


