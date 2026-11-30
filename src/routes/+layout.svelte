<script lang="ts">
	let { children } = $props();
</script>

{@render children?.()}

<style>
	:global(html) {
		/* Для плавного скролла к якорям */
		scroll-behavior: smooth;
	}
	:global(:root) {
		--my-light: oklch(0.972 0.004 245 / 0.9);
		--my-light-1: oklch(0.91 0.004 245 / 0.9);
		--my-light-hover: oklch(0.899 0.004 245 / 0.9);
		--my-dark: oklch(0.22 0.004 245/0.9);
		--my-dark-1: oklch(0.3 0.004 245/0.9);
		--my-dark-body: oklch(0.3 0.004 245/0.9);
		--bs-bg-body: light-dark(var(--bs-white), var(--bs-gray-800));
	}

	:global(body) {
		background: light-dark(var(--bs-white), var(--my-dark-body));
	}

	:global(.light) {
		background: light-dark(var(--my-light), var(--my-dark));
		color: light-dark(var(--bs-black), var(--bs-white));
		backdrop-filter: blur(1em);
	}
	:global(.light .light) {
		background: transparent;
		backdrop-filter: none;
	}
	:global(.btn.light:hover) {
		background: light-dark(var(--my-light-hover), var(--bs-gray-800));
	}

	:global(.light-1) {
		background: light-dark(var(--my-light-1), var(--my-dark-1));
		color: light-dark(var(--bs-black), var(--bs-white));
		backdrop-filter: blur(1em);
	}
	:global(.btn.light-1:hover) {
		background: light-dark(var(--bs-gray-200), var(--bs-gray-800));
	}

	:global(.dark) {
		background: light-dark(var(--my-dark), var(--my-light-1));
		color: light-dark(var(--bs-white), var(--bs-black));
		backdrop-filter: blur(1em);
	}
	:global(.dark .dark) {
		background: transparent;
		backdrop-filter: none;
	}
	:global(.btn.dark:hover) {
		background: light-dark(var(--bs-black), var(--bs-gray-050));
	}
</style>
