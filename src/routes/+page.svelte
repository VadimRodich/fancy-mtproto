<script lang="ts">
    import type { PageProps } from './$types'
    const { data }: PageProps = $props()
</script>

<div class="gap-4 grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] p-4">
    {#each data.list as { server, port, secret }, i (i)}
        <div class="bg-mist-800 border border-mist-700 overflow-hidden p-2 rounded-md space-y-1">
            <div class="truncate">Host: {server}</div>
            <div>Port: {port}</div>
            <div class="truncate">Secret: {secret}</div>
            <div class="flex flex-row justify-end gap-2">
                <a
                    class="bg-sky-900 border border-sky-800 cursor-pointer items-center flex h-8 justify-center rounded hover:bg-sky-800 hover:border-sky-700 px-2 active:translate-y-px"
                    href={`tg://proxy?server=${server}&port=${port}&secret=${secret}`}
                    target="_blank"
                    rel="noreferrer noopener">Add to Telegram</a
                >
            </div>
        </div>
    {/each}
</div>
