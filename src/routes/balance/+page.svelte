<script>
	import { onMount, tick } from 'svelte';
	import { HDKey } from '@scure/bip32';
	import { api, versions, password, mnemonic } from '$lib';
	import { getAddress, p2wpkh } from '@scure/btc-signer/payment';
	import { mnemonicToSeedSync } from '@scure/bip39';
	import Copy from '$lib/Copy.svelte';

	let address = $derived(node ? p2wpkh(node.publicKey).address : undefined);
	let loading = $state();
	let utxos = [];
	let balance = $state();
	let pending = $state();

	onMount(async () => {
		setTimeout(checkBalance, 1000);
	});

	let node = $derived.by(() => {
		console.log('YO', !$mnemonic);
		if (!$mnemonic) return;
		console.log('NO');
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
		utxos = await fetch(`${api}/address/${address}/utxo`).then((r) => r.json());

		balance = 0;
		pending = 0;

		for (let { value, status } of utxos) {
			if (status.confirmed) balance += value;
			else pending += value;
		}

		loading = false;
	};
</script>

<div>
	{#if address}
		<div class="flex flex-wrap items-center gap-2 text-base break-all">
			<div>
				{address}
			</div>

			<div class="flex w-full justify-center sm:w-auto">
				<Copy bind:text={address} />
				<button type="submit" class="btn ml-auto !w-auto grow">
					<iconify-icon icon="ph:coins-bold" width={32} />
				</button>
			</div>
		</div>
	{/if}
</div>

{#if loading}
	<div>
		<div class="loading loading-spinner"></div>
	</div>
{:else if typeof balance !== 'undefined'}
	<div class="flex items-center gap-2">
		<div>
			Balance: {balance + pending} sats
		</div>
		{#if balance + pending > 0}
			<button type="submit" class="btn ml-auto" onclick={() => (withdrawing = true)}>
				Withdraw</button
			>
		{/if}
	</div>
{/if}
