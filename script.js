/* ==========================================================================
   NexusMind — Interactive UI, Tokenomics Chart, Roadmap & Nostr Web Client
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeroNetworkCanvas();
  initMobileNav();
  initTokenomicsChart();
  initRoadmap();
  initModals();
  initNostrClientSimulator();
});

/* --------------------------------------------------------------------------
   1. Hero Decentralized Node Network Canvas Animation
   -------------------------------------------------------------------------- */
function initHeroNetworkCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  const nodeCount = Math.min(48, Math.floor((width * height) / 18000));
  const nodes = Array.from({ length: Math.max(24, nodeCount) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    radius: Math.random() * 2 + 1.4
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 255, 0.75)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          const alpha = (1 - dist / 145) * 0.25;
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('navLinks');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive $NMD Tokenomics Donut Chart
   -------------------------------------------------------------------------- */
function initTokenomicsChart() {
  const allocations = [
    { label: 'Community treasury', percent: 40, tokens: '40,000,000 $NMD', color: '#00E5FF' },
    { label: 'Community operations', percent: 20, tokens: '20,000,000 $NMD', color: '#6366F1' },
    { label: 'Ecosystem', percent: 20, tokens: '20,000,000 $NMD', color: '#A855F7' },
    { label: 'Core development', percent: 10, tokens: '10,000,000 $NMD', color: '#10B981' },
    { label: 'Early contributors', percent: 10, tokens: '10,000,000 $NMD', color: '#F59E0B' }
  ];

  const svg = document.getElementById('tokenChart');
  const listEl = document.getElementById('allocationList');
  const centerLabel = document.getElementById('chartCenterLabel');
  if (!svg || !listEl || !centerLabel) return;

  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  allocations.forEach((item, idx) => {
    // Create SVG Donut Segment
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const dashArray = `${(item.percent / 100) * circumference} ${circumference}`;
    const dashOffset = -((cumulativePercent / 100) * circumference);
    cumulativePercent += item.percent;

    circle.setAttribute('cx', '130');
    circle.setAttribute('cy', '130');
    circle.setAttribute('r', String(radius));
    circle.setAttribute('fill', 'transparent');
    circle.setAttribute('stroke', item.color);
    circle.setAttribute('stroke-width', '34');
    circle.setAttribute('stroke-dasharray', dashArray);
    circle.setAttribute('stroke-dashoffset', String(dashOffset));
    circle.classList.add('donut-slice');
    circle.dataset.index = String(idx);
    svg.appendChild(circle);

    // Create Legend Row
    const row = document.createElement('div');
    row.className = 'allocation-row';
    row.dataset.index = String(idx);
    row.innerHTML = `
      <div class="alloc-left">
        <span class="alloc-swatch" style="background:${item.color}"></span>
        <div>
          <div class="alloc-title">${item.label}</div>
          <div class="alloc-tokens">${item.tokens}</div>
        </div>
      </div>
      <div class="alloc-pct">${item.percent}%</div>
    `;
    listEl.appendChild(row);

    const activate = () => {
      document.querySelectorAll('.donut-slice, .allocation-row').forEach((el) => el.classList.remove('active'));
      circle.classList.add('active');
      row.classList.add('active');
      centerLabel.innerHTML = `
        <span class="center-symbol">$NMD</span>
        <span class="center-percent" style="color:${item.color}">${item.percent}%</span>
        <span class="center-name">${item.label}</span>
      `;
    };

    circle.addEventListener('mouseenter', activate);
    circle.addEventListener('click', activate);
    row.addEventListener('mouseenter', activate);
    row.addEventListener('click', activate);
  });
}

/* --------------------------------------------------------------------------
   4. Exact 14-Item NexusMind Technical Roadmap
   -------------------------------------------------------------------------- */
function initRoadmap() {
  const milestones = [
    {
      step: '01',
      category: 'client',
      tag: 'Nostr Core',
      text: 'Implement a basic web client for nostr protocol'
    },
    {
      step: '02',
      category: 'client',
      tag: 'Privacy • NIP-04',
      text: 'Encrypted Direct Messages'
    },
    {
      step: '03',
      category: 'client',
      tag: 'Article Tree',
      text: 'The Article Window with reply, like, and remeber capability'
    },
    {
      step: '04',
      category: 'nips',
      tag: 'Search UX',
      text: 'Add search in article tree window.'
    },
    {
      step: '05',
      category: 'client',
      tag: 'Publishing',
      text: 'Allow formatting of articles using markdown'
    },
    {
      step: '06',
      category: 'relays',
      tag: 'Trust & Relays',
      text: 'Events from trusted users may suggest relays.'
    },
    {
      step: '07',
      category: 'relays',
      tag: 'Relay Discovery',
      text: 'Add relays from all sources of relay recommendations'
    },
    {
      step: '08',
      category: 'relays',
      tag: 'Resilience',
      text: 'Permanently connected relays mechanism which should restart if they close. Probably a retry algorithm that backs off over time.'
    },
    {
      step: '09',
      category: 'nips',
      tag: 'Deep Indexing',
      text: 'Enhance search function searches profiles, messages, subjects, nicknames, pubkeys, ids, tags, etc.'
    },
    {
      step: '10',
      category: 'nips',
      tag: 'NIP-08 Mentions',
      text: 'Implement NIP-08 which mentions of events by allowing the user to right click on an event in the header tree and select "insert reference" from a popup menu.'
    },
    {
      step: '11',
      category: 'relays',
      tag: 'Web of Trust',
      text: 'Show list of trusted users.'
    },
    {
      step: '12',
      category: 'client',
      tag: 'Power User UX',
      text: 'Add keyboard shortcuts.'
    },
    {
      step: '13',
      category: 'relays',
      tag: 'Web of Trust',
      text: 'Implement un-trust.'
    },
    {
      step: '14',
      category: 'nips',
      tag: 'NIP-12 Queries',
      text: 'Implement NIP-12 which allows any single-letter tag present in an event to be queried.'
    }
  ];

  const container = document.getElementById('roadmapTimeline');
  const tabs = document.querySelectorAll('.filter-tab');
  if (!container) return;

  function renderItems(filter) {
    const filtered = filter === 'all' ? milestones : milestones.filter((m) => m.category === filter);
    container.innerHTML = filtered
      .map(
        (m) => `
        <article class="roadmap-item">
          <div class="roadmap-step">${m.step}</div>
          <div class="roadmap-content">
            <div class="roadmap-meta">
              <span class="roadmap-tag">${m.tag}</span>
              <span class="roadmap-status">● Active Spec</span>
            </div>
            <p class="roadmap-text">${m.text}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  renderItems('all');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderItems(tab.dataset.filter || 'all');
    });
  });
}

/* --------------------------------------------------------------------------
   5. Modal Controls (Launch Application & Docs) + Keyboard Shortcuts
   -------------------------------------------------------------------------- */
function initModals() {
  const appModal = document.getElementById('appModal');
  const docsModal = document.getElementById('docsModal');

  document.querySelectorAll('[data-open-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      docsModal?.classList.remove('open');
      appModal?.classList.add('open');
    });
  });

  document.querySelectorAll('[data-open-docs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appModal?.classList.remove('open');
      docsModal?.classList.add('open');
    });
  });

  document.querySelectorAll('[data-close-modals]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appModal?.classList.remove('open');
      docsModal?.classList.remove('open');
    });
  });

  [appModal, docsModal].forEach((modal) => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';

    if (e.key === 'Escape') {
      appModal?.classList.remove('open');
      docsModal?.classList.remove('open');
      document.getElementById('eventContextMenu')?.classList.remove('visible');
    }

    if (!isTyping && appModal?.classList.contains('open')) {
      if (e.key === '/') {
        e.preventDefault();
        document.getElementById('appGlobalSearch')?.focus();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        document.getElementById('composerSubject')?.focus();
      } else if (e.key === '?') {
        e.preventDefault();
        showToast('Shortcuts: [/] Search • [N] New Article • [Right-Click] NIP-08 Reference • [Esc] Close');
      }
    }
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Nostr Web Client Simulator (Implements Roadmap Features)
   -------------------------------------------------------------------------- */
function initNostrClientSimulator() {
  let unmdBalance = 120;
  let currentView = 'articles';
  let selectedEventId = 'evt_01';
  let contextTargetId = null;

  const trustedUsers = [
    { name: 'satoshi_node', pubkey: 'npub1nexus8x9q2v7k4m0p5' },
    { name: 'alice_nostr', pubkey: 'npub1alice4r8t2w9z1x6c3' },
    { name: 'relay_architect', pubkey: 'npub1relay7k3m9n2p4q8v5' }
  ];

  const relays = [
    { url: 'wss://relay.nexusmind.io', status: 'connected', backoff: 1 },
    { url: 'wss://nos.lol', status: 'connected', backoff: 1 },
    { url: 'wss://relay.damus.io', status: 'connected', backoff: 1 }
  ];

  let recommendedRelay = 'wss://nostr.wine';

  const events = [
    {
      id: 'evt_01',
      author: 'satoshi_node',
      pubkey: 'npub1nexus8x9q2v7k4m0p5',
      subject: 'Why Open Protocols Beat Walled Gardens',
      body: 'With **NexusMind**, your social graph lives across decentralized relays rather than a single corporate server. Use `NIP-08` right-click references to cite any event in the tree.',
      tags: { t: ['nostr', 'freedom'], r: ['wss://relay.nexusmind.io'] },
      likes: 14,
      remembered: true,
      replies: ['Great breakdown on relay portability!']
    },
    {
      id: 'evt_02',
      author: 'alice_nostr',
      pubkey: 'npub1alice4r8t2w9z1x6c3',
      subject: 'Relay Recommendations & Exponential Backoff',
      body: 'Trusted peers can recommend high-uptime relays. If a WebSocket closes unexpectedly, NexusMind automatically reconnects using an *exponential backoff* retry timer (`1s -> 2s -> 4s`).',
      tags: { t: ['relays', 'decentralized'], p: ['npub1nexus8x9q2v7k4m0p5'] },
      likes: 9,
      remembered: false,
      replies: []
    },
    {
      id: 'evt_03',
      author: 'relay_architect',
      pubkey: 'npub1relay7k3m9n2p4q8v5',
      subject: 'Querying Events with NIP-12 Single-Letter Tags',
      body: 'Filter the header tree by `#t` (topic), `#p` (pubkey), `#e` (event reference), or `#r` (relay URL) directly from the search toolbar.',
      tags: { t: ['nip12', 'protocol'], e: ['evt_01'] },
      likes: 11,
      remembered: false,
      replies: []
    }
  ];

  const encryptedDMs = [
    {
      id: 'dm_01',
      sender: 'alice_nostr',
      ciphertext: 'nip04:8f9c2e1b7a4d...==?iv=9x2k1m',
      plaintext: 'Hey! Have you tested the new NIP-08 right-click event reference menu in NexusMind?'
    },
    {
      id: 'dm_02',
      sender: 'relay_architect',
      ciphertext: 'nip04:3d7a1c9e5b2f...==?iv=4p8w2q',
      plaintext: 'Recommended adding wss://nostr.wine to your persistent relay pool.'
    }
  ];

  const feedListEl = document.getElementById('appFeedList');
  const readerEl = document.getElementById('articleReader');
  const trustedListEl = document.getElementById('trustedUsersList');
  const relayListEl = document.getElementById('relayStatusList');
  const recRelayBox = document.getElementById('recommendedRelaysBox');
  const contextMenu = document.getElementById('eventContextMenu');

  function awardUnmd(amount, reason) {
    unmdBalance += amount;
    const balEl = document.getElementById('unmdBalance');
    if (balEl) balEl.textContent = `${unmdBalance} $UNMD`;
    showToast(`+${amount} $UNMD earned • ${reason}`);
  }

  function formatMarkdown(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/
/g, '<br />');
  }

  function renderTrustedUsers() {
    if (!trustedListEl) return;
    document.getElementById('trustedCount').textContent = String(trustedUsers.length);
    trustedListEl.innerHTML = trustedUsers.length
      ? trustedUsers
          .map(
            (u) => `
          <li class="trusted-item">
            <span>✓ ${u.name}</span>
            <button type="button" class="untrust-btn" data-untrust="${u.pubkey}">Un-trust</button>
          </li>
        `
          )
          .join('')
      : '<li class="trusted-item"><span>No trusted users selected</span></li>';

    trustedListEl.querySelectorAll('[data-untrust]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = trustedUsers.findIndex((u) => u.pubkey === btn.dataset.untrust);
        if (idx !== -1) {
          const removed = trustedUsers.splice(idx, 1)[0];
          renderTrustedUsers();
          renderFeed();
          showToast(`Removed ${removed.name} from Trusted Users`);
        }
      });
    });
  }

  function renderRelays() {
    if (!relayListEl) return;
    relayListEl.innerHTML = relays
      .map(
        (r) => `
        <li class="relay-item">
          <span class="relay-url" title="${r.url}">${r.url}</span>
          <span class="relay-state ${r.status}">
            ${r.status === 'connected' ? 'OPEN' : `RETRY (${r.backoff}s)`}
          </span>
        </li>
      `
      )
      .join('');

    if (recRelayBox) {
      recRelayBox.innerHTML = recommendedRelay
        ? `
          <div>Trusted peer suggests: <strong>${recommendedRelay}</strong></div>
          <button type="button" class="add-rec-relay-btn" id="acceptRecRelay">+ Add Recommended Relay</button>
        `
        : '<div>All trusted relay recommendations active.</div>';

      document.getElementById('acceptRecRelay')?.addEventListener('click', () => {
        relays.push({ url: recommendedRelay, status: 'connected', backoff: 1 });
        recommendedRelay = '';
        renderRelays();
        awardUnmd(10, 'Added recommended relay');
      });
    }
  }

  function renderReader(evt) {
    if (!readerEl) return;
    if (!evt) {
      readerEl.innerHTML = '<p>Select an event from the Article Header Tree to inspect or reply.</p>';
      return;
    }

    const isTrusted = trustedUsers.some((u) => u.pubkey === evt.pubkey);
    const tagBadges = Object.entries(evt.tags)
      .flatMap(([k, vals]) => vals.map((v) => `#${k}:${v}`))
      .join('  ');

    readerEl.innerHTML = `
      <h2 class="reader-title">${evt.subject}</h2>
      <div class="reader-meta">
        Author: <strong>${evt.author}</strong> ${isTrusted ? '• ✓ Trusted' : ''} • ID: ${evt.id} • ${evt.pubkey}
      </div>
      <div class="reader-body">${formatMarkdown(evt.body)}</div>
      <div class="event-tags" style="margin-bottom:16px">${tagBadges}</div>
      <div class="reader-actions">
        <button type="button" class="action-chip" id="likeEvtBtn">❤️ Like (${evt.likes})</button>
        <button type="button" class="action-chip" id="rememberEvtBtn">
          ${evt.remembered ? '🔖 Remembered' : '📑 Remember'}
        </button>
        <button type="button" class="action-chip" id="replyEvtBtn">💬 Quick Reply (${evt.replies.length})</button>
      </div>
      ${
        evt.replies.length
          ? `<div style="border-top:1px solid var(--border-subtle);padding-top:12px;">
              <strong style="font-size:0.82rem;color:var(--text-secondary)">Thread Replies:</strong>
              ${evt.replies.map((r) => `<p style="font-size:0.84rem;margin-top:6px;color:var(--text-primary)">↳ ${r}</p>`).join('')}
            </div>`
          : ''
      }
    `;

    document.getElementById('likeEvtBtn')?.addEventListener('click', () => {
      evt.likes += 1;
      renderReader(evt);
      awardUnmd(2, 'Liked event');
    });

    document.getElementById('rememberEvtBtn')?.addEventListener('click', () => {
      evt.remembered = !evt.remembered;
      document.getElementById('rememberedCount').textContent = String(events.filter((e) => e.remembered).length);
      renderReader(evt);
      showToast(evt.remembered ? 'Saved to Remembered Articles' : 'Removed from Remembered');
    });

    document.getElementById('replyEvtBtn')?.addEventListener('click', () => {
      const reply = prompt('Enter reply to this Nostr event:');
      if (reply && reply.trim()) {
        evt.replies.push(reply.trim());
        renderReader(evt);
        awardUnmd(10, 'Published thread reply');
      }
    });
  }

  function renderFeed() {
    if (!feedListEl) return;
    const query = (document.getElementById('appGlobalSearch')?.value || '').trim().toLowerCase();
    const nip12Tag = document.getElementById('nip12TagFilter')?.value || '';

    if (currentView === 'dms') {
      document.getElementById('feedViewTitle').textContent = 'Encrypted Direct Messages (NIP-04)';
      feedListEl.innerHTML = encryptedDMs
        .map(
          (dm) => `
          <div class="tree-event-card">
            <div class="tree-event-top">
              <strong>From: ${dm.sender}</strong>
              <span class="trusted-badge">🔒 NIP-04 Encrypted</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);margin-bottom:6px">${dm.ciphertext}</div>
            <div class="tree-event-snippet" style="-webkit-line-clamp:unset;color:var(--text-primary)">${dm.plaintext}</div>
          </div>
        `
        )
        .join('');
      return;
    }

    document.getElementById('feedViewTitle').textContent =
      currentView === 'remembered' ? 'Remembered Articles' : 'Article Header Tree';

    const filtered = events.filter((evt) => {
      if (currentView === 'remembered' && !evt.remembered) return false;
      if (nip12Tag && (!evt.tags[nip12Tag] || evt.tags[nip12Tag].length === 0)) return false;
      if (!query) return true;

      const tagString = Object.values(evt.tags).flat().join(' ').toLowerCase();
      return (
        evt.author.toLowerCase().includes(query) ||
        evt.pubkey.toLowerCase().includes(query) ||
        evt.subject.toLowerCase().includes(query) ||
        evt.body.toLowerCase().includes(query) ||
        evt.id.toLowerCase().includes(query) ||
        tagString.includes(query)
      );
    });

    feedListEl.innerHTML = filtered.length
      ? filtered
          .map((evt) => {
            const isTrusted = trustedUsers.some((u) => u.pubkey === evt.pubkey);
            return `
            <div class="tree-event-card ${evt.id === selectedEventId ? 'selected' : ''}" data-evt-id="${evt.id}">
              <div class="tree-event-top">
                <span><strong>${evt.author}</strong> ${isTrusted ? '<span class="trusted-badge">✓ Trusted</span>' : ''}</span>
                <span style="font-family:var(--font-mono);color:var(--text-muted)">${evt.id}</span>
              </div>
              <div class="tree-event-subject">${evt.subject}</div>
              <div class="tree-event-snippet">${evt.body}</div>
            </div>
          `;
          })
          .join('')
      : '<p style="color:var(--text-muted);font-size:0.86rem;">No matching Nostr events found for current filter.</p>';

    feedListEl.querySelectorAll('.tree-event-card').forEach((card) => {
      card.addEventListener('click', () => {
        selectedEventId = card.dataset.evtId;
        const found = events.find((e) => e.id === selectedEventId);
        renderFeed();
        renderReader(found);
      });

      // Right-click popup menu for NIP-08 "Insert Reference"
      card.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        contextTargetId = card.dataset.evtId;
        if (contextMenu) {
          contextMenu.style.left = `${Math.min(e.clientX, window.innerWidth - 240)}px`;
          contextMenu.style.top = `${Math.min(e.clientY, window.innerHeight - 140)}px`;
          contextMenu.classList.add('visible');
        }
      });
    });
  }

  // Context Menu Actions (NIP-08 Insert Reference, Trust Toggle, Remember)
  document.addEventListener('click', () => contextMenu?.classList.remove('visible'));

  document.getElementById('ctxInsertRef')?.addEventListener('click', () => {
    if (!contextTargetId) return;
    const composer = document.getElementById('composerBody');
    if (composer) {
      composer.value += `${composer.value ? ' ' : ''}#[${contextTargetId}] `;
      composer.focus();
      showToast(`Inserted NIP-08 event reference #[${contextTargetId}]`);
    }
  });

  document.getElementById('ctxToggleTrust')?.addEventListener('click', () => {
    const evt = events.find((e) => e.id === contextTargetId);
    if (!evt) return;
    const existingIdx = trustedUsers.findIndex((u) => u.pubkey === evt.pubkey);
    if (existingIdx !== -1) {
      trustedUsers.splice(existingIdx, 1);
      showToast(`Un-trusted ${evt.author}`);
    } else {
      trustedUsers.push({ name: evt.author, pubkey: evt.pubkey });
      showToast(`Added ${evt.author} to Trusted Users`);
    }
    renderTrustedUsers();
    renderFeed();
  });

  document.getElementById('ctxRememberEvent')?.addEventListener('click', () => {
    const evt = events.find((e) => e.id === contextTargetId);
    if (!evt) return;
    evt.remembered = true;
    document.getElementById('rememberedCount').textContent = String(events.filter((e) => e.remembered).length);
    showToast(`Remembered "${evt.subject}"`);
  });

  // Publish New Markdown Article
  document.getElementById('publishArticleBtn')?.addEventListener('click', () => {
    const subjectEl = document.getElementById('composerSubject');
    const bodyEl = document.getElementById('composerBody');
    const tagsEl = document.getElementById('composerTags');

    const subject = subjectEl?.value.trim();
    const body = bodyEl?.value.trim();
    if (!subject || !body) {
      showToast('Please enter both an article subject and Markdown content.');
      return;
    }

    const parsedTags = (tagsEl?.value || 'nostr')
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const newEvt = {
      id: `evt_0${events.length + 1}`,
      author: 'you_sovereign',
      pubkey: 'npub1you7x9m2k4p8v3z6w1',
      subject,
      body,
      tags: { t: parsedTags },
      likes: 1,
      remembered: false,
      replies: []
    };

    events.unshift(newEvt);
    selectedEventId = newEvt.id;
    subjectEl.value = '';
    bodyEl.value = '';
    tagsEl.value = '';

    currentView = 'articles';
    renderFeed();
    renderReader(newEvt);
    awardUnmd(25, 'Published Markdown article');
  });

  // Simulate Relay Disconnect + Exponential Backoff Auto-Restart
  document.getElementById('simulateDropBtn')?.addEventListener('click', () => {
    const target = relays[0];
    if (!target || target.status === 'retrying') return;
    target.status = 'retrying';
    target.backoff = 2;
    renderRelays();
    showToast(`Relay ${target.url} closed. Retrying with exponential backoff (${target.backoff}s)...`);

    setTimeout(() => {
      target.status = 'connected';
      target.backoff = 1;
      renderRelays();
      showToast(`Relay ${target.url} reconnected automatically.`);
    }, 2000);
  });

  // View Switcher Tabs
  document.querySelectorAll('.app-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.app-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentView = tab.dataset.appView || 'articles';
      renderFeed();
    });
  });

  // Search & NIP-12 Filter Listeners
  document.getElementById('appGlobalSearch')?.addEventListener('input', renderFeed);
  document.getElementById('nip12TagFilter')?.addEventListener('change', renderFeed);
  document.getElementById('shortcutsHelpBtn')?.addEventListener('click', () => {
    showToast('Shortcuts: [/] Search • [N] New Article • [Right-Click] NIP-08 Reference • [Esc] Close');
  });

  renderTrustedUsers();
  renderRelays();
  renderFeed();
  renderReader(events[0]);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
