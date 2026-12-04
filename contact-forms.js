(() => {
  const tabs = [...document.querySelectorAll('[data-contact-tab]')];
  const panels = [...document.querySelectorAll('[data-contact-panel]')];
  const areas = [
    'গকুলনগর',
    'সোসাইটি',
    'টাট্টিবাড়ী',
    'সেনওয়ালিয়া',
    'পানধোয়া',
    'আমবাগান',
    'প্রফেসর পাড়া',
    'মনোদিয়া'
  ];
  const successMessage = document.querySelector('#contact-success');
  const banglaToEnglishDigits = new Map([...`০১২৩৪৫৬৭৮৯`].map((digit, index) => [digit, String(index)]));
  const normalizePhone = (value) => [...value]
    .map((digit) => banglaToEnglishDigits.get(digit) || digit)
    .join('')
    .replace(/\D/g, '');

  // Keep the visible panel and ARIA tab state in sync.
  const activateTab = (name, focusTab = false) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.contactTab === name;
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && focusTab) tab.focus();
    });
    panels.forEach((panel) => {
      const isActive = panel.dataset.contactPanel === name;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });
    successMessage.hidden = true;
    successMessage.textContent = '';
  };

  document.querySelectorAll('[data-area-options]').forEach((container, formIndex) => {
    areas.forEach((area, areaIndex) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'areas[]';
      input.value = area;
      input.id = `contact-area-${formIndex}-${areaIndex}`;
      label.htmlFor = input.id;
      label.append(input, document.createTextNode(area));
      container.append(label);
    });
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.contactTab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex].dataset.contactTab, true);
    });
  });

  document.querySelectorAll('[data-other-issue]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const field = checkbox.closest('form').querySelector('[data-other-issue-field]');
      field.hidden = !checkbox.checked;
      field.querySelector('input').required = checkbox.checked;
    });
  });

  const getFormData = (form) => {
    const formType = form.dataset.contactForm;
    const payload = {
      formType,
      website: form.elements.website.value.trim(),
      name: form.elements.name.value.trim(),
      phone: normalizePhone(form.elements.phone.value.trim()),
      areas: [...form.querySelectorAll('[name="areas[]"]:checked')].map((input) => input.value)
    };

    if (formType === 'feedback') {
      payload.message = form.elements.message.value.trim();
    } else if (formType === 'survey') {
      payload.issues = [...form.querySelectorAll('[name="issues[]"]:checked')].map((input) => input.value);
      payload.otherIssue = form.elements.otherIssue.value.trim();
      payload.suggestion = form.elements.suggestion.value.trim();
    } else {
      payload.profession = form.elements.profession.value.trim();
      payload.shifts = [...form.querySelectorAll('[name="shifts[]"]:checked')].map((input) => input.value);
      payload.days = [...form.querySelectorAll('[name="days[]"]:checked')].map((input) => input.value);
      payload.contribution = form.elements.contribution.value.trim();
    }
    return payload;
  };

  const createEmailDraft = (payload) => {
    const formTitles = {
      feedback: 'আপনার মতামত',
      survey: 'কেমন ওয়ার্ড চান?',
      volunteer: 'ইচ্ছুক ভলান্টিয়ার'
    };
    const lines = [
      `ফর্ম: ${formTitles[payload.formType]}`,
      `নাম: ${payload.name}`,
      `মোবাইল / WhatsApp: ${payload.phone}`,
      `এলাকা / মহল্লা: ${payload.areas.join(', ')}`
    ];

    if (payload.formType === 'feedback') {
      lines.push('', 'মতামত:', payload.message);
    } else if (payload.formType === 'survey') {
      lines.push(`গুরুত্বপূর্ণ বিষয়: ${payload.issues.join(', ')}`);
      if (payload.otherIssue) lines.push(`অন্যান্য বিষয়: ${payload.otherIssue}`);
      lines.push('', 'ওয়ার্ড ৫ নিয়ে প্রত্যাশা / প্রস্তাবনা:', payload.suggestion);
    } else {
      lines.push(`পেশা / শিক্ষাগত পরিচয়: ${payload.profession}`);
      lines.push(`কাজের সময়: ${payload.shifts.join(', ')}`);
      lines.push(`সুবিধাজনক দিন: ${payload.days.length ? payload.days.join(', ') : 'উল্লেখ করা হয়নি'}`);
      if (payload.contribution) lines.push('', 'ভলান্টিয়ার অবদান / ধারণা:', payload.contribution);
    }

    return `mailto:ward5member@gmail.com?subject=${encodeURIComponent(`ওয়ার্ড ৫: ${formTitles[payload.formType]}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  // Validate required text, mobile number, area, and form-specific choices before sending.
  const validateForm = (form, payload) => {
    const areasField = form.querySelector('[data-area-fieldset]');
    const issueField = form.querySelector('[data-required-options="issues"]');
    const shiftField = form.querySelector('[data-required-options="shifts"]');
    const phoneInput = form.elements.phone;
    phoneInput.setCustomValidity('');

    if (!payload.name) return { field: form.elements.name, message: 'আপনার পূর্ণ নাম লিখুন।' };
    if (!/^01\d{9}$/.test(payload.phone)) {
      phoneInput.setCustomValidity('মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে এবং ০১ দিয়ে শুরু হতে হবে।');
      return { field: phoneInput, message: 'সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন (যেমন: ০১৮১২২৮০৮০০)।' };
    }
    if (payload.areas.length === 0) return { field: areasField, message: 'আপনার অন্তত একটি এলাকা নির্বাচন করুন।' };
    if (payload.formType === 'feedback' && !payload.message) {
      return { field: form.elements.message, message: 'আপনার মতামত লিখুন।' };
    }
    if (payload.formType === 'survey') {
      if (payload.issues.length === 0) return { field: issueField, message: 'আপনার কাছে গুরুত্বপূর্ণ অন্তত একটি বিষয় নির্বাচন করুন।' };
      if (payload.issues.includes('অন্যান্য') && !payload.otherIssue) {
        return { field: form.elements.otherIssue, message: 'অন্যান্য বিষয়টি লিখুন।' };
      }
      if (!payload.suggestion) return { field: form.elements.suggestion, message: 'আপনার প্রত্যাশা বা প্রস্তাবনা লিখুন।' };
    }
    if (payload.formType === 'volunteer') {
      if (!payload.profession) return { field: form.elements.profession, message: 'আপনার পেশা বা শিক্ষাগত পরিচয় লিখুন।' };
      if (payload.shifts.length === 0) return { field: shiftField, message: 'আপনার সুবিধাজনক সময় নির্বাচন করুন।' };
    }
    return null;
  };

  const showFormError = (form, error) => {
    const output = form.querySelector('.contact-form-error');
    output.textContent = error.message;
    output.hidden = false;
    const focusTarget = error.field instanceof HTMLFieldSetElement
      ? error.field.querySelector('input')
      : error.field instanceof HTMLLabelElement
        ? error.field.querySelector('input, textarea')
        : error.field;
    focusTarget?.setAttribute?.('aria-invalid', 'true');
    focusTarget?.focus?.();
    focusTarget?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  };

  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    form.addEventListener('input', (event) => {
      event.target.removeAttribute('aria-invalid');
      const errorOutput = form.querySelector('.contact-form-error');
      errorOutput.hidden = true;
    });
    form.addEventListener('change', () => {
      const errorOutput = form.querySelector('.contact-form-error');
      errorOutput.hidden = true;
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const errorOutput = form.querySelector('.contact-form-error');
      errorOutput.hidden = true;
      errorOutput.textContent = '';
      successMessage.hidden = true;
      const payload = getFormData(form);
      const validationError = validateForm(form, payload);
      if (validationError) {
        showFormError(form, validationError);
        return;
      }

      const submitButton = form.querySelector('.contact-submit');
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.dataset.originalText = submitButton.textContent.trim();
      submitButton.textContent = 'পাঠানো হচ্ছে…';

      try {
        successMessage.textContent = 'আপনার তথ্যসহ ইমেইল খসড়া তৈরি হচ্ছে। পাঠাতে ইমেইল অ্যাপে Send চাপুন।';
        successMessage.hidden = false;
        successMessage.focus();
        window.location.href = createEmailDraft(payload);
      } catch (error) {
        errorOutput.textContent = error.message || 'ইমেইল খসড়া তৈরি করা যায়নি। আবার চেষ্টা করুন।';
        errorOutput.hidden = false;
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.textContent = submitButton.dataset.originalText;
      }
    });
  });
})();
