const BGSizePx = 50

function UpdateBG() {
    const Y = window.scrollY
    document.body.style.backgroundPosition = `center ${Y / 2}px`
}

document.body.style.backgroundSize = `${BGSizePx}px ${BGSizePx}px`

UpdateBG()
window.addEventListener("scroll", UpdateBG)