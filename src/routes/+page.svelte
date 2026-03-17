<script lang="ts">
  import { onMount } from 'svelte';
  import { fetchStudies, getTotalParticipants } from '$lib/api';
  import type { Study } from '$lib/types';

  let studies: Study[] = [];
  let loading = true;
  let error = '';

  onMount(async () => {
    try {
      studies = await fetchStudies();
    } catch (e) {
      error = e instanceof Error ? e.message : 'Unknown error';
    } finally {
      loading = false;
    }
  });

  $: totalParticipants = getTotalParticipants(studies);
</script>

<main>
  <header>
    <h1>Research Study Viewer</h1>
    <p class="subtitle">CNNP Lab — Internal Tool</p>
  </header>

  {#if loading}
    <p class="status">Loading studies…</p>
  {:else if error}
    <p class="status error">⚠ {error}</p>
  {:else}
    <div class="summary">
      <strong>{studies.length}</strong> studies &nbsp;|&nbsp;
      <strong>{totalParticipants}</strong> total participants
    </div>

    <div class="grid">
      {#each studies as study (study.id)}
        <div class="card">
          <h2>{study.title}</h2>
          <p>Participants: <strong>{study.participant_count}</strong></p>
          <span class="badge {study.status}">{study.status}</span>
        </div>
      {/each}
    </div>
  {/if}
</main>

<style>
  main {
    max-width: 860px;
    margin: 2rem auto;
    padding: 0 1.5rem;
    font-family: system-ui, sans-serif;
    color: #1a1a2e;
  }
  header { margin-bottom: 2rem; }
  h1 { margin: 0; font-size: 1.8rem; }
  .subtitle { color: #666; margin: 0.25rem 0 0; }
  .status { font-size: 1rem; color: #555; }
  .error { color: #c0392b; font-weight: 600; }
  .summary {
    background: #f0f4ff;
    border-radius: 8px;
    padding: 0.75rem 1rem;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
  }
  .grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
  .card {
    padding: 1.25rem;
    border: 1px solid #dde3f0;
    border-radius: 10px;
    background: #fff;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  }
  .card h2 { font-size: 1rem; margin: 0 0 0.5rem; }
  .card p  { margin: 0 0 0.75rem; font-size: 0.9rem; color: #444; }
  .badge {
    display: inline-block;
    padding: 0.2rem 0.6rem;
    border-radius: 99px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
  }
  .badge.complete { background: #d4edda; color: #155724; }
  .badge.ongoing  { background: #fff3cd; color: #856404; }
</style>
