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

    const sidebar = document.querySelector('.w-sidebar')
    const content = document.querySelector('#nova .content')

    if (sidebar && content) {
        sidebar.style = 'height: 100%'

        content.style.marginLeft = sidebar.offsetWidth + 'px'
        content.style.width = 'auto'
        content.style.maxWidth = '100%'
    }
}
