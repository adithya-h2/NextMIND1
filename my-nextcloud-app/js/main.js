import { createApp } from 'vue'
import TalkWidget from './components/TalkWidget.vue'

const mountWidget = () => {
	if (document.getElementById('talk-widget-mount')) return
	const mount = document.createElement('div')
	mount.id = 'talk-widget-mount'
	mount.style.position = 'fixed'
	mount.style.top = '88px'
	mount.style.right = '24px'
	mount.style.zIndex = '9999'
	document.body.appendChild(mount)
	createApp(TalkWidget).mount('#talk-widget-mount')
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', mountWidget)
} else {
	mountWidget()
}

document.addEventListener('DOMContentLoaded', function() {
	console.log('My Nextcloud App loaded!')
})




