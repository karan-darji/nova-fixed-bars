window.addEventListener('DOMContentLoaded', function() {
    calibrateWidths()
})

window.addEventListener('load', function() {
    calibrateWidths()
})

window.addEventListener('resize', function() {
    calibrateWidths()
})

function calibrateWidths() {
    let viewport = document.querySelector('meta[name=viewport]');
    if (viewport) {
        viewport.setAttribute(
            'content',
            'width=device-width, height=device-height, initial-scale=1.0, minimum-scale=1.0'
        );
    }

    let contentHeader = document.querySelector('#nova .h-header')
    if (contentHeader) {
        contentHeader.style.width = '100%'
    }
}
