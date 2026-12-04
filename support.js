(() => {
  const button = document.querySelector('#support-button');
  const countOutput = document.querySelector('#support-count');
  const labelOutput = document.querySelector('#support-label');
  const statusOutput = document.querySelector('#support-status');
  if (!button || !countOutput || !labelOutput || !statusOutput) return;

  const storageKey = 'shaon-support-token-v1';
  const localCountKey = 'shaon-support-local-count-v1';
  const localVotedKey = 'shaon-support-local-voted-v1';
  const baseCount = 6790;
  let fallbackCount = baseCount;
  let fallbackVoted = false;

  countOutput.textContent = baseCount.toLocaleString('en-US');

  function getToken() {
    let token = localStorage.getItem(storageKey);
    if (token) return token;
    if (!globalThis.crypto?.getRandomValues) throw new Error('secure_random_unavailable');
    const bytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(bytes);
    token = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(storageKey, token);
    return token;
  }

  function readFallbackState() {
    try {
      const storedCount = Number(localStorage.getItem(localCountKey));
      if (Number.isSafeInteger(storedCount) && storedCount >= baseCount) fallbackCount = storedCount;
      fallbackVoted = localStorage.getItem(localVotedKey) === 'true';
    } catch {}
    return { count: fallbackCount, voted: fallbackVoted };
  }

  function saveFallbackState() {
    try {
      localStorage.setItem(localCountKey, String(fallbackCount));
      localStorage.setItem(localVotedKey, String(fallbackVoted));
    } catch {}
  }

  function renderState(result) {
    countOutput.textContent = result.count.toLocaleString('en-US');
    labelOutput.textContent = result.voted ? 'সমর্থন জানিয়েছে' : 'সমর্থন জানাই';
    button.disabled = result.voted;
    button.setAttribute('aria-pressed', String(result.voted));
    statusOutput.textContent = result.voted ? 'আপনি ইতিমধ্যে সমর্থন জানিয়েছেন।' : '';
  }

  async function requestSupport(action) {
    try {
      const response = await fetch('support.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        credentials: 'same-origin',
        body: JSON.stringify({ action, token: getToken() })
      });
      const result = await response.json();
      if (!response.ok || !Number.isSafeInteger(result.count) || typeof result.voted !== 'boolean') {
        throw new Error('support_request_failed');
      }
      renderState(result);
      return result;
    } catch {
      const result = readFallbackState();
      let incremented = false;
      if (action === 'vote' && !result.voted) {
        result.count += 1;
        result.voted = true;
        fallbackCount = result.count;
        fallbackVoted = true;
        saveFallbackState();
        incremented = true;
      }
      const fallbackResult = { ...result, incremented };
      renderState(fallbackResult);
      return fallbackResult;
    }
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    statusOutput.textContent = 'সমর্থন গণনা করা হচ্ছে।';
    try {
      const result = await requestSupport('vote');
      statusOutput.textContent = result.incremented
        ? 'আপনার সমর্থন গণনা করা হয়েছে।'
        : 'আপনি ইতিমধ্যে সমর্থন জানিয়েছেন।';
    } catch {
      button.disabled = false;
      statusOutput.textContent = 'সমর্থন গণনা করা যায়নি। আবার চেষ্টা করুন।';
    }
  });

  requestSupport('state').catch(() => {
    renderState(readFallbackState());
  });
})();
