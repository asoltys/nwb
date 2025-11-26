<script>
	import { wallet } from '$lib';

	let amount = $state(21);
	let address = $state(
		'ark1qq4hfssprtcgnjzf8qlw2f78yvjau5kldfugg29k34y7j96q2w4t5c8fc2ffrwfshcp4mkyu4m9rywpfqle5lmfqh6uc28564heq8aeygsf6vf'
	);
	let txid = $state();

	const submit = async () => {
		try {
			txid = await wallet.sendBitcoin({
				address,
				amount
			});
		} catch (e) {
			console.log(e);
		}
	};
</script>

<form onsubmit={submit} class="w-full space-y-2">
	<div class="flex gap-2">
		<input class="grow" placeholder="Address" bind:value={address} />
		<input placeholder="Amount" bind:value={amount} />
	</div>
	<button type="submit" class="btn w-full">Submit</button>
</form>

{#if txid}
	{txid}
{/if}
