<script lang="ts">
  import copy from '$lib/content/home.json';
</script>

<section class="content-sections" aria-label="About Airportle">
  <div class="content-inner">
    <section class="content-block" id="about">
      <h2>{copy.about.title}</h2>
      {#each copy.about.paragraphs as paragraph}
        <p>{paragraph}</p>
      {/each}
    </section>

    <section class="content-block" id="how-to-play">
      <h2>{copy.howToPlay.title}</h2>
      <ol class="steps-list">
        {#each copy.howToPlay.steps as step}
          <li>
            <p>{step.text}</p>
            <div class="step-example-row" aria-label={step.label}>
              {#each step.tiles as tile}
                <div
                  class="example-tile"
                  class:correct={tile.state === 'correct'}
                  class:present={tile.state === 'present'}
                  class:absent={tile.state === 'absent'}
                >
                  {tile.letter}
                </div>
              {/each}
            </div>
          </li>
        {/each}
      </ol>
    </section>

    <section class="content-block" id="faq">
      <h2>{copy.faq.title}</h2>
      <div class="faq-list">
        {#each copy.faq.items as item, index}
          <details class="faq-item" open={index === 0}>
            <summary>
              <span>{item.question}</span>
              <span class="faq-toggle" aria-hidden="true"></span>
            </summary>
            <p>{item.answer}</p>
          </details>
        {/each}
      </div>
    </section>
  </div>
</section>
