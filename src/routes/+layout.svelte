<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<div class="min-h-screen bg-gradient-to-b from-green-50 to-amber-50">
	<nav class="bg-green-800 p-4 text-white shadow-lg">
		<div class="container mx-auto flex items-center justify-between">
			<a href="/" class="text-2xl font-bold">Our Farm & Ranch</a>
			<div class="flex gap-6">
				<a href="/" class="hover:text-green-200">Home</a>
				<a href="/about" class="hover:text-green-200">About</a>
				<a href="/contact" class="hover:text-green-200">Contact</a>
			</div>
		</div>
	</nav>

	<main class="container mx-auto p-8">
		{@render children()}
	</main>

	<footer class="bg-green-800 p-6 text-center text-white">
		<p>Our Farm & Ranch</p>
	</footer>
</div>
