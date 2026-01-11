<!-- Hero Section with Video Background -->
<section class="hero-section relative flex min-h-[85vh] items-center overflow-hidden">
	<!-- Background Video -->
	<div class="absolute inset-0 z-0">
		<video
			autoplay
			muted
			loop
			playsinline
			class="h-full w-full object-cover"
		>
			<source src="/video/hero-montage.mp4" type="video/mp4" />
		</video>
		<div class="absolute inset-0 bg-gradient-to-r from-[var(--color-cream)]/85 via-[var(--color-cream)]/50 to-[var(--color-cream)]/10"></div>
	</div>

	<!-- Content -->
	<div class="container-wide relative z-10">
		<div class="max-w-2xl">
			<p class="text-label animate-fade-in-up mb-6">145 Acres in Nanoose Bay</p>

			<h1 class="display-hero animate-fade-in-up delay-100 mb-8">
				A new life,<br>
				<span class="text-accent">rooted in the land</span>
			</h1>

			<p class="animate-fade-in-up delay-200 mb-10 max-w-xl text-xl leading-relaxed opacity-80">
				We're embarking on a journey to Northwest Bay Ranch &mdash; where wide open spaces
				meet sustainable farming, and every sunrise brings new possibilities.
			</p>

			<div class="animate-fade-in-up delay-300 flex flex-wrap gap-4">
				<a href="/about" class="btn-primary">
					Our Story
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M5 12h14M12 5l7 7-7 7"/>
					</svg>
				</a>
				<a href="/contact" class="btn-outline">Get Updates</a>
			</div>
		</div>
	</div>
</section>

<!-- Divider with accent -->
<div class="container-wide">
	<div class="section-divider"></div>
</div>

<!-- What We're Building Section -->
<section class="py-20">
	<div class="container-wide">
		<div class="mb-16 max-w-2xl">
			<p class="text-label animate-fade-in mb-4">The Vision</p>
			<h2 class="display-medium animate-fade-in-up delay-100">
				More than a farm &mdash;<br>
				<span class="text-accent">a way of living</span>
			</h2>
		</div>

		<div class="grid gap-6 md:grid-cols-3">
			<!-- Card 1 - Produce -->
			<div class="card animate-scale-in delay-200 overflow-hidden p-0">
				<div class="h-48 overflow-hidden">
					<img src="/photos/forest.jpg" alt="Forest and fields" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
				</div>
				<div class="p-6">
					<h3 class="display-medium mb-3" style="font-size: 1.5rem;">Fresh Produce</h3>
					<p class="opacity-70">
						Seasonal vegetables and fruits grown with care, harvested at peak ripeness
						for your family's table.
					</p>
				</div>
			</div>

			<!-- Card 2 - Animals -->
			<div class="card animate-scale-in delay-300 overflow-hidden p-0">
				<div class="h-48 overflow-hidden">
					<img src="/photos/horses.jpg" alt="Horses in pasture" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
				</div>
				<div class="p-6">
					<h3 class="display-medium mb-3" style="font-size: 1.5rem;">Pasture-Raised</h3>
					<p class="opacity-70">
						Happy animals raised on open pastures, the way nature intended.
						Ethical, sustainable, delicious.
					</p>
				</div>
			</div>

			<!-- Card 3 - Barn -->
			<div class="card animate-scale-in delay-400 overflow-hidden p-0">
				<div class="h-48 overflow-hidden">
					<img src="/photos/barn.jpg" alt="Red barn" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
				</div>
				<div class="p-6">
					<h3 class="display-medium mb-3" style="font-size: 1.5rem;">Farm Visits</h3>
					<p class="opacity-70">
						Come experience rural life firsthand. Weekend tours, seasonal events,
						and a warm welcome.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Feature Banner -->
<section class="py-20">
	<div class="container-wide">
		<div class="card card-accent animate-fade-in-up relative overflow-hidden p-12 md:p-16">
			<!-- Decorative element -->
			<div class="organic-shape absolute -right-10 -top-10 h-48 w-48 bg-white/10"></div>

			<div class="relative max-w-2xl">
				<p class="text-label mb-4" style="color: rgba(255,255,255,0.7);">Join the Journey</p>
				<h2 class="display-medium mb-6" style="font-size: clamp(1.75rem, 4vw, 2.5rem);">
					Follow along as we build our dream
				</h2>
				<p class="mb-8 text-lg opacity-90">
					We're documenting every step of this adventure &mdash; from the first seeds planted
					to the first harvest. Be part of our story from the very beginning.
				</p>
				<a href="/contact" class="btn-primary" style="background: var(--color-cream); color: var(--color-soil);">
					Stay Connected
				</a>
			</div>
		</div>
	</div>
</section>

<!-- The Property -->
<section class="py-20">
	<div class="container-wide">
		<div class="grid items-center gap-12 lg:grid-cols-2">
			<div class="animate-fade-in-up">
				<p class="text-label mb-4">The Property</p>
				<h2 class="display-medium mb-6">
					145 acres of<br>
					<span class="text-accent">possibility</span>
				</h2>
				<p class="mb-6 text-lg leading-relaxed opacity-80">
					Rolling pastures, mature forests, a creek running through, and views of
					the mountains and Nanoose Bay. This land has been waiting for new stewards
					to bring it back to life.
				</p>
				<ul class="space-y-3 opacity-70">
					<li class="flex items-center gap-3">
						<span class="text-[var(--color-terracotta)]">&#10003;</span>
						Multiple pastures with existing fencing
					</li>
					<li class="flex items-center gap-3">
						<span class="text-[var(--color-terracotta)]">&#10003;</span>
						Barn, outbuildings, and riding arena
					</li>
					<li class="flex items-center gap-3">
						<span class="text-[var(--color-terracotta)]">&#10003;</span>
						Creek and natural water features
					</li>
					<li class="flex items-center gap-3">
						<span class="text-[var(--color-terracotta)]">&#10003;</span>
						Mountain and ocean views
					</li>
				</ul>
			</div>
			<div class="animate-scale-in delay-200 overflow-hidden rounded-sm shadow-xl">
				<img src="/photos/fields.jpg" alt="Open pastures at Northwest Bay Ranch" class="w-full" />
			</div>
		</div>
	</div>
</section>

<!-- Simple CTA -->
<section class="py-20">
	<div class="container-narrow text-center">
		<p class="text-label animate-fade-in mb-4">Questions?</p>
		<h2 class="display-medium animate-fade-in-up delay-100 mb-6">
			We'd love to hear from you
		</h2>
		<p class="animate-fade-in-up delay-200 mx-auto mb-8 max-w-lg opacity-70">
			Whether you're curious about our plans, interested in future products,
			or just want to say hello &mdash; reach out anytime.
		</p>
		<a href="/contact" class="btn-primary animate-fade-in-up delay-300">
			Get in Touch
		</a>
	</div>
</section>

<style>
	.hero-section {
		margin-top: -73px; /* Offset for sticky nav */
		padding-top: 73px;
	}
</style>
