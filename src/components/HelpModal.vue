<template>
  <a
    class="help-modal-question-mark"
    href="#"
    title="About"
    @click.prevent="$refs.dialog.showModal()"
  >❔️</a>
  <dialog
    class="help-modal"
    ref="dialog"
  >
    <button @click="$refs.dialog.close()">&times;</button>
    <h2>About</h2>
    <p>
      TJW Fiddle is a client-side HTML/CSS/JS playground.
      It auto-runs if there is no JS.
    </p>
    <h3>AI Disclosure</h3>
    <p>No AI was used at any point in the creation of this site.</p>
    <hr />
    <p>
      Source available <a href="https://github.com/TheJaredWilcurt/fiddle">here</a>.
      MIT Licensed.
      &copy;2026
    </p>
  </dialog>
</template>

<script>
export default {
  name: 'HelpModal'
};
</script>

<style>
.help-modal {
  background: var(--border);
  border-color: var(--hljs-number);
  color: var(--text);
  z-index: 3;
  &::backdrop {
    background: rgba(from var(--border) r g b / 0.5);
    backdrop-filter: blur(1px);
  }
  a {
    color: var(--hljs-number);
    text-decoration: underline;
  }
}
.help-modal-question-mark {
  opacity: 0.5;
  &:focus,
  &:hover {
    text-decoration: none;
    opacity: 1.0;
  }
}
</style>
