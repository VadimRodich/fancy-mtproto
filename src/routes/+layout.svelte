<script lang="ts">
    import './layout.css'
    import favicon from '$lib/assets/favicon.ico'
    let { children } = $props()
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <link
        href="https://fonts.googleapis.com/css2?family=Datatype:wght@100..900&display=swap"
        rel="stylesheet"
    />
    <title>MTProto Proxy List</title>
</svelte:head>
{@render children()}
