<script lang="ts">
	import { onMount } from 'svelte';
	import { wallet } from '$lib';
	import { toast, SvelteToast } from '@zerodevx/svelte-toast';
	import '../app.css';

	let showNotification = (m) => {
		toast.pop();

		toast.push(m, {
			theme: {
				'--toastBarBackground': '#FFCE22'
			}
		});
	};

	let { children } = $props();
	let process = async (notification) => {
		console.log('GOT', notification);
		switch (notification.type) {
			case 'vtxo':
				for (const vtxo of notification.newVtxos) {
					console.log(`Received payment of ${vtxo.value} sats`);

					showNotification(`Received ${vtxo.value} sats!`);
				}
				break;
		}
	};

	let stop;
	onMount(() => {
		wallet.notifyIncomingFunds(process);
	});
</script>

<div
	class="container mx-auto max-w-3xl space-y-5 rounded-2xl bg-gray-100 p-8 text-xl shadow-lg"
	data-theme="light"
>
	<div class="flex items-center justify-center gap-2">
		<div>
			<a href="/" class="mx-auto text-2xl">Arktik Wallet</a>
		</div>
	</div>

	{@render children()}
</div>

<SvelteToast options={{ reversed: true, intro: { y: 192 } }} />
