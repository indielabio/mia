<script lang="ts">
  import { site, pad } from '../site';
  import { reveal } from '../reveal';
</script>

<section class="info">
  <div class="wrap info-row">
    {#each site.highlights as item, i (item.title)}
      <div class="item" use:reveal>
        <span class="num">{pad(i)}</span>
        <div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .info {
    background: #fff;
    border-bottom: 1px solid var(--line);
    padding: 38px 0;
  }

  .info-row {
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
  }

  .item {
    flex: 1 1 260px;
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }

  .num {
    font-size: 12px;
    font-weight: 600;
    color: var(--teal);
    letter-spacing: 0.1em;
    margin-top: 5px;
  }

  h3 {
    font-size: 21px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 4px;
  }

  p {
    font-size: 14px;
    color: var(--muted);
  }
</style>
