<template>
	<div class="chat-widget">
		<div class="chat-header">
			<div class="header-icon">💬</div>
			<div class="header-text">
				<h2>Chat Room</h2>
				<p>{{ selectedRoomName || 'Choose a room below 👇' }}</p>
			</div>
		</div>
		<div class="messages-area" ref="messagesContainer">
			<div v-for="message in messages" :key="message.id" class="message-bubble">
				<div class="user-name">{{ message.actorDisplayName }}</div>
				<div class="message-text">{{ message.message }}</div>
			</div>
		</div>
		<div class="message-input-area">
			<input v-model="newMessage" @keyup.enter="sendMessage" type="text" class="message-input" placeholder="Type your message here..." />
			<button class="send-button" @click="sendMessage">Send</button>
		</div>
	</div>
</template>
<script setup>
import { ref, nextTick } from 'vue'
const messages = ref([])
const newMessage = ref('')
const selectedRoomName = ref('General')
const messagesContainer = ref(null)
const sendMessage = async () => {
	const trimmed = newMessage.value.trim()
	if (!trimmed) return
	messages.value.push({ id: Date.now(), actorDisplayName: 'You', message: trimmed })
	newMessage.value = ''
	await nextTick()
	if (messagesContainer.value) {
		messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
	}
}
</script>
<style scoped>
.chat-widget { width: 360px; border-radius: 16px; padding: 14px; background: rgba(255,255,255,0.75); backdrop-filter: blur(8px); box-shadow: 0 10px 30px rgba(0,0,0,0.08); color: var(--color-main-text); }
.chat-header { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.messages-area { max-height: 320px; overflow-y: auto; padding-right:6px }
.message-bubble { background: #fff; border-radius: 12px; padding:10px; margin:8px 0; box-shadow: 0 4px 12px rgba(0,0,0,0.06) }
.message-input-area { display:flex; gap:8px; margin-top:10px }
.message-input { flex:1; padding:10px; border-radius: 10px; border:1px solid #e0e0e0 }
.send-button { padding:8px 12px; border-radius:10px; border:none; background: var(--color-primary); color:#fff; cursor:pointer }
</style>
