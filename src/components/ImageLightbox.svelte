<script>
  import { onMount } from 'svelte';

  let isOpen = false;
  let currentImage = '';
  let lightboxElement;

  // Function to open the lightbox
  function openLightbox(src) {
    currentImage = src;
    isOpen = true;
    document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
  }

  // Function to close the lightbox
  function closeLightbox() {
    isOpen = false;
    document.body.style.overflow = '';
  }

  // Handle ESC key press to close lightbox
  function handleKeydown(event) {
    if (event.key === 'Escape' && isOpen) {
      closeLightbox();
    }
  }

  // Handle clicks on the backdrop (outside the image) to close lightbox
  function handleBackdropClick(event) {
    if (event.target === lightboxElement) {
      closeLightbox();
    }
  }

  // Set up global events
  onMount(() => {
    // Setup event listener for images
    const images = document.querySelectorAll('.content img');
    images.forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => openLightbox(img.src));
    });

    // Listen for ESC key
    window.addEventListener('keydown', handleKeydown);

    return () => {
      // Clean up event listeners
      window.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

{#if isOpen}
  <div
    class="lightbox"
    bind:this={lightboxElement}
    on:click={handleBackdropClick}
  >
    <div class="lightbox-content">
      <img src={currentImage} alt="Enlarged view" />
      <button class="close-button" on:click={closeLightbox}>×</button>
    </div>
  </div>
{/if}

<style>
  .lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(5px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    padding: 2rem;
  }

  .lightbox-content {
    position: relative;
    max-width: 90%;
    max-height: 90%;
    display: flex;
    justify-content: center;
    animation: fadeIn 0.3s;
  }

  .lightbox-content img {
    max-width: 100%;
    max-height: 90vh;
    object-fit: contain;
    cursor: auto;
    border-radius: 4px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .close-button {
    position: absolute;
    top: -2rem;
    right: -2rem;
    background: transparent;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .close-button:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }

  /* Add CSS to make original images clickable */
  :global(.content img) {
    cursor: zoom-in;
    transition: transform 0.2s;
  }

  :global(.content img:hover) {
    transform: scale(1.01);
  }
</style>
