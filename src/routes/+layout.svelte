<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<div class="page-wrapper">
	<!-- Navigation -->
	<nav class="nav-main">
		<div class="container-wide flex items-center justify-between">
			<a href="/" class="nav-logo">
				<img src="/logo.svg" alt="Northwest Bay Ranch" class="h-12" />
			</a>
			<div class="flex items-center gap-8">
				<a href="/" class="nav-link">Home</a>
				<a href="/about" class="nav-link">About</a>
				<a href="/contact" class="nav-link">Contact</a>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main>
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="footer-main">
		<div class="container-wide">
			<div class="grid gap-12 md:grid-cols-3">
				<!-- Brand Column -->
				<div>
					<img src="/logo.svg" alt="Northwest Bay Ranch" class="h-14 brightness-0 invert opacity-90" />
					<p class="text-sm leading-relaxed opacity-80">
						A new chapter begins. Fresh produce, pasture-raised animals,
						and the simple beauty of life on the land.
					</p>
				</div>

				<!-- Quick Links -->
				<div>
					<p class="text-label mb-4" style="color: var(--color-wheat);">Explore</p>
					<div class="flex flex-col gap-2">
						<a href="/" class="text-sm">Home</a>
						<a href="/about" class="text-sm">Our Story</a>
						<a href="/contact" class="text-sm">Get in Touch</a>
					</div>
				</div>

				<!-- Contact Info -->
				<div>
					<p class="text-label mb-4" style="color: var(--color-wheat);">Visit Us</p>
					<p class="text-sm opacity-80">
						2632 Northwest Bay Road<br>
						Opening Spring 2026
					</p>
				</div>
			</div>

			<!-- Bottom Bar -->
			<div class="mt-12 border-t border-white/10 pt-6 text-center">
				<p class="text-xs opacity-60">
					&copy; 2026 Northwest Bay Ranch. All rights reserved.
				</p>
			</div>
		</div>
	</footer>
</div>
