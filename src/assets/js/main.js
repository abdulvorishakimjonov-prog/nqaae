// Long titles cut with .line-clamp-* get a Bootstrap tooltip with the full text
function initTooltips() {
    if (typeof bootstrap === 'undefined' || !bootstrap.Tooltip) return

    document.querySelectorAll('.line-clamp-1, .line-clamp-2, .line-clamp-3').forEach(el => {
        if (el.classList.contains('no-tooltip')) return

        const isClamped = el.scrollHeight > el.offsetHeight

        if (isClamped && !el.hasAttribute('data-bs-toggle')) {
            el.setAttribute('data-bs-toggle', 'tooltip')
            el.setAttribute('data-bs-placement', 'bottom')
            el.setAttribute('title', el.innerText.trim())

            new bootstrap.Tooltip(el)
        }
    })
}

// Sticky header: a frosted background once the page is scrolled
function initHeader() {
    const header = document.querySelector('.header')
    if (!header) return

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
}

// Language switch: mark the picked language (the links themselves lead to the other versions)
function initLang() {
    const items = document.querySelectorAll('.lang-item')
    const label = document.querySelector('.lang-text')
    items.forEach(item => item.addEventListener('click', () => {
        items.forEach(el => el.classList.toggle('is-active', el === item))
        if (label) label.textContent = item.textContent.trim()
    }))
}

function initAppOnContentLoaded() {
    initHeader()
    initLang()
}

function initAppOnFullLoad() {
    initTooltips()
}

document.addEventListener('DOMContentLoaded', initAppOnContentLoaded)
window.addEventListener('load', initAppOnFullLoad)
