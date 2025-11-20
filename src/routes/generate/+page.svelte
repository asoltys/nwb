<script>
	import { hex } from '@scure/base';
	import { HDKey } from '@scure/bip32';
	import * as btc from '@scure/btc-signer';
	import { goto } from '$app/navigation';
	import { onMount, tick } from 'svelte';
	import { focus, mnemonic, password } from '$lib';
	import { generateMnemonic } from '@scure/bip39';
	import { wordlist } from '@scure/bip39/wordlists/english';
	import Copy from '$lib/Copy.svelte';

	import 'iconify-icon';

	const pastePassword = async () => {
		$password = await navigator.clipboard.readText();
	};

	const pasteSeed = async () => {
		$mnemonic = await navigator.clipboard.readText();
	};

	const togglePassword = () => (revealPassword = !revealPassword);
	const toggleSeed = () => (revealSeed = !revealSeed);


	let fees, rate;
	let utxos = [];

	let api = 'https://mempool.space/api';
	let amt = $state();
	// let destination = $state('bc1qqz6nlwxwmfqw0v864p5sggqst2xf0mevtyc579');
	// let password = $state('123');
	// let mnemonic = $state(
	// 	'lizard armor follow dinner quarter talent truly among column rebuild arrest mix'
	// );
	// let withdrawing = $state(true);
	let destination = $state();
	let withdrawing = $state();
	let revealPassword = $state(false);
	let revealSeed = $state(true);
	let txid = $state();

	let balance = $state();
	let pending = $state();

	let loading = $state();

	let generate = async () => {
		$mnemonic = await generateMnemonic(wordlist);
	};

	onMount(async () => {
		// setTimeout(checkBalance, 1000);
		generate();

		if (NET === 'regtest') {
			fees = { fastestFee: 281, halfHourFee: 271, hourFee: 256, economyFee: 44, minimumFee: 22 };
		} else {
			fees = await fetch(`${api}/v1/fees/recommended`).then((r) => r.json());
		}

		rate = fees['halfHourFee'];
	});

</script>

<form class="space-y-5" onsubmit={checkBalance}>
	<div class="mx-auto w-3/4 p-4 shadow">
		{$mnemonic}
	</div>
	<div class="mx-auto flex w-full flex-wrap justify-center gap-2 sm:w-auto">
		<Copy bind:text={$mnemonic} />
		<button type="button" class="btn !w-auto grow" onclick={generate}>
			<iconify-icon icon="ph:dice-five-bold" width={32} />
		</button>
	</div>

	<div class="flex flex-wrap gap-2">
		{#if revealPassword}
			<input
				class="input w-full min-w-[200px] sm:w-auto"
				placeholder="Passphrase"
				bind:value={$password}
			/>
		{:else}
			<input
				type="password"
				class="input w-full min-w-[200px] sm:w-auto"
				placeholder="Passphrase"
				bind:value={$password}
			/>
		{/if}

		<div class="flex w-full justify-center sm:w-auto">
			<button type="button" class="btn !w-auto grow" onclick={togglePassword}>
				<iconify-icon icon={revealPassword ? 'ph:eye-bold' : 'ph:eye-slash-bold'} width={32} />
			</button>

			<Copy bind:text={$password} />

			<button type="button" class="btn !w-auto grow" onclick={pastePassword}>
				<iconify-icon icon="ph:clipboard-text-bold" width={32} />
			</button>
		</div>
	</div>
</form>

<a href="/balance" class="btn">Next</a>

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

{#if txid}
	<div class="flex">
		<div>Transaction completed!</div>
		<div class="ml-auto">
			<a href={`https://mempool.space/tx/${txid}`} class="btn">Details</a>
		</div>
	</div>
{:else if withdrawing}
	<input class="input w-full" placeholder="Destination address" bind:value={destination} />

	<input class="input w-full" placeholder="Amount" bind:value={amt} />

	<button type="submit" class="btn ml-auto" onclick={send}> Send</button>
{/if}
