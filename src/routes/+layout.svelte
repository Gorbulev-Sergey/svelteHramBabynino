<script lang="ts">
	let { children } = $props();
</script>

{@render children?.()}

<style>
	/* Настройка цветов фона для светлой и темной темы */
	:global(:root) {
		--my-light: oklch(0.972 0.004 245 / 0.9);
		--my-light-hover: oklch(0.899 0.004 245 / 0.9);
		--my-dark: oklch(0.22 0.004 245/0.9);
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

	:global(.dark) {
		background: light-dark(var(--my-dark), var(--my-light));
		color: light-dark(var(--bs-white), var(--bs-black));
		backdrop-filter: blur(1em);
	}
	:global(.dark .dark) {
		background: transparent;
		backdrop-filter: none;
	}
	:global(.btn.dark:hover) {
		background: light-dark(var(--bs-black), var(--my-dark));
	}
</style>
