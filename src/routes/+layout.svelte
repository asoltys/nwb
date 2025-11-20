<script lang="ts">
	import '../app.css';

	let { children } = $props();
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
