;(() => {
  const role = $('.handoff')
  if (role) {
    const input = $('#identity')
    input.oninput = () => input.setCustomValidity('')
    role.onsubmit = (e) => {
      e.preventDefault()
      const value = input.value.trim()
      if (
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) &&
        !/^(?:\+?91|0)?[6-9]\d{9}$/.test(value.replace(/[ ()-]/g, ''))
      ) {
        input.setCustomValidity('Enter an email address or an Indian mobile number.')
        input.reportValidity()
        return
      }
      input.value = ''
      role.hidden = true
      const next = document.createElement('div')
      next.className = 'nextStep'
      next.innerHTML =
        '<h3>Continue in the app</h3><p>Install MistriPro, then choose ' +
        page +
        ' and sign in there. Your details have been cleared from this page.</p><a class="btn">Continue to Google Play ↗</a> <button class="plain" type="button">Back</button>'
      role.after(next)
      const link = next.querySelector('a')
      link.href = role.action
      link.focus()
      next.querySelector('button').onclick = () => {
        next.remove()
        role.hidden = false
        input.focus()
      }
    }
  }
  const form = $('#help')
  if (form) {
    const output = document.createElement('output')
    output.setAttribute('role', 'status')
    const button = form.querySelector('button')
    button.after(output)
    form.onsubmit = async (e) => {
      e.preventDefault()
      button.disabled = true
      output.textContent = 'Sending…'
      try {
        if (location.protocol === 'file:') throw Error()
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
          signal: AbortSignal.timeout(15000),
        })
        if (!response.ok || !(await response.json()).ok) throw Error()
        output.textContent = 'Message sent to support. Please check your inbox for a reply.'
        form.reset()
        form.elements.topic.onchange()
      } catch {
        output.innerHTML =
          'Delivery could not be confirmed. Your message is still here. Try again or <a href="mailto:support@mistriproind.com">email support</a>.'
      } finally {
        button.disabled = false
      }
    }
  }
  const toggles = all('.switch button')
  toggles.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        toggles.forEach((b) => b.setAttribute('aria-pressed', b === btn))
        $('.scope').hidden = !!i
        $('.sample').hidden = !i
      }),
  )
  const box = $('.cookies')
  const get = (name) =>
    document.cookie
      .split('; ')
      .find((v) => v.startsWith(name + '='))
      ?.split('=')[1]
  const set = (name, value, days) => {
    document.cookie =
      name +
      '=' +
      value +
      '; Path=/; SameSite=Lax; Max-Age=' +
      days * 86400 +
      (location.protocol === 'https:' ? '; Secure' : '')
  }
  const choices = all('.cookies button')
  $('.settings').onclick = () => {
    box.hidden = false
    choices[0].focus()
  }
  choices.forEach(
    (b, i) =>
      (b.onclick = () => {
        box.hidden = true
        set('mp_consent', i ? 'yes' : 'essential', 180)
        if (!i) set('mp_filter', '', 0)
      }),
  )
  if (!get('mp_consent')) box.hidden = false
  const groups = all('[data-group]')
  if (get('mp_consent') === 'yes' && !location.search && !location.hash)
    groups[Number(get('mp_filter'))]?.click()
  groups.forEach((b, i) =>
    b.addEventListener('click', () => {
      if (get('mp_consent') === 'yes') set('mp_filter', i, 30)
    }),
  )
  if (!reduced && window.IntersectionObserver) {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('arrive')
          observer.unobserve(target)
        }
      }),
    )
    all('[data-cat]').forEach((d, i) => {
      d.style.setProperty('--delay', (i % 3) * 65 + 'ms')
      observer.observe(d)
    })
  }
})()
