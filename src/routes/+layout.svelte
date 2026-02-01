<script>
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
    import ThemeToggle from "$lib/components/ThemeToggle.svelte";
</script>

<div class="min-h-screen flex flex-col">
	<Header />
    <div class="absolute top-4 right-4">
        <ThemeToggle />
    </div>
	<main class="grow">
		<slot />
	</main>
	<Footer />
</div>