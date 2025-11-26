<script>
	import { SingleKey, Wallet } from '@arkade-os/sdk';
	import { onMount, tick } from 'svelte';
	import { HDKey } from '@scure/bip32';
	import { api, versions, password, mnemonic } from '$lib';
	import { getAddress, p2wpkh } from '@scure/btc-signer/payment';
	import { mnemonicToSeedSync } from '@scure/bip39';
	import Copy from '$lib/Copy.svelte';

		const identity = SingleKey.fromHex(
			'ce66c68f8875c0c98a502c666303dc183a21600130013c06f9d1edf60207abf2'
		);

	let address = $derived(node ? p2wpkh(node.publicKey).address : undefined);
	let loading = $state();
	let utxos = [];
	let balance = $state();
	let pending = $state();

	onMount(async () => {
		setTimeout(checkBalance, 1000);
	});

	let node = $derived.by(() => {
		if (!$mnemonic) return;
		try {
			const seed = mnemonicToSeedSync($mnemonic.trim(), $password.trim());
			const root = HDKey.fromMasterSeed(seed, versions);
			return root.derive(`m/84'/0'/0'/0/0`);
		} catch (e) {
			console.log(e);
		}
	});

	let checkBalance = async (e) => {
		e?.preventDefault();
		loading = true;

		const wallet = await Wallet.create({
			identity,
			arkServerUrl: 'https://arkade.computer'
		});

		balance = await wallet.getBalance();

		loading = false;
	};
</script>

{#if loading}
	<div>
		<div class="loading loading-spinner"></div>
	</div>
{:else if typeof balance !== 'undefined'}
	<div class="flex items-center gap-2">
		<div>
			{balance.available} sats
		</div>
	</div>
{/if}

<div class="flex gap-2 justify-center w-full">
<a href="/receive" class="btn grow">Receive</a>
<a href="/send" class="btn grow">Send</a>
</div>
