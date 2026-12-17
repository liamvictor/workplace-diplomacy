(function () {
  'use strict';

  /* ========================================================================
     FLOWCHART DATA MODEL (8 DECISION NODES -> 9 DIPLOMATIC RESPONSES)
     ======================================================================== */

  const ROOT_ID = 'q1';
  const THEME_STORAGE_KEY = 'flowchart-theme';

  const CATEGORIES = {
    time: {
      label: 'Meetings & Time',
      accent: 'var(--cat-time)',
      className: 'cat-time'
    },
    info: {
      label: 'Info & Ownership',
      accent: 'var(--cat-info)',
      className: 'cat-info'
    },
    boundaries: {
      label: 'Scope & Boundaries',
      accent: 'var(--cat-boundaries)',
      className: 'cat-boundaries'
    }
  };

  const NODES = {
    /* -------------------- QUESTIONS -------------------- */
    q1: {
      id: 'q1',
      type: 'question',
      shortTitle: 'Calendar/chat crime, or task/work pushback?',
      title: 'What kind of workplace mischief are we dealing with?',
      helper: 'Pick the broad category that best sums up what just landed in your inbox, calendar, or chat.',
      choices: [
        {
          tag: 'Option A',
          shortLabel: 'Meetings & chat',
          edgeLabel: 'Meetings',
          label: 'Calendar & conversation crimes',
          description: 'Someone is booking unnecessary meetings, dragging out a call, or rehashing an old debate.',
          next: 'q2-time'
        },
        {
          tag: 'Option B',
          shortLabel: 'Tasks & work',
          edgeLabel: 'Tasks',
          label: 'Tasks, requests & unsolicited opinions',
          description: 'Someone wants answers, is offloading work, making unrealistic demands, or critiquing your approach.',
          next: 'q2-work'
        }
      ]
    },

    'q2-time': {
      id: 'q2-time',
      type: 'question',
      shortTitle: 'Trying to book a new meeting?',
      title: 'Are they trying to put a brand-new meeting in the diary?',
      helper: 'The dreaded "quick 30-minute sync" with twelve people and zero agenda.',
      choices: [
        {
          tag: 'Yes',
          shortLabel: 'Yes',
          label: 'Yes, they want a meeting invite',
          description: 'They want to pull everyone into a call for something that could easily be sorted over email or chat.',
          next: 'r5'
        },
        {
          tag: 'No',
          shortLabel: 'No',
          label: 'No, we are already talking (still)',
          description: 'The conversation is already happening, or simply refusing to stay buried.',
          next: 'q3-rehash'
        }
      ]
    },

    'q3-rehash': {
      id: 'q3-rehash',
      type: 'question',
      shortTitle: 'Reopening a settled topic with nothing new?',
      title: 'Are they reopening a settled topic with zero new updates?',
      helper: 'Decide whether this is Groundhog Day or simply an endless ramble.',
      choices: [
        {
          tag: 'Yes',
          shortLabel: 'Yes',
          label: 'Yes, same debate, different Tuesday',
          description: 'Nothing has changed since the last time we went round in circles on this.',
          next: 'r2'
        },
        {
          tag: 'No',
          shortLabel: 'No',
          label: 'No, it is just dragging on far too long',
          description: 'The meeting or thread has lost the plot and is quietly burning through everyone’s afternoon.',
          next: 'r9'
        }
      ]
    },

    'q2-work': {
      id: 'q2-work',
      type: 'question',
      shortTitle: 'Asking for info/help, or pushing on work/deadlines?',
      title: 'What are they actually doing?',
      helper: 'Are they trying to make you do the legwork, or challenging how and when things get done?',
      choices: [
        {
          tag: 'Option A',
          shortLabel: 'Info & legwork',
          edgeLabel: 'Legwork',
          label: 'Asking me for answers or doing their legwork',
          description: 'Questions they could answer themselves, details you already sent, or tasks sliding onto your plate.',
          next: 'q3-info'
        },
        {
          tag: 'Option B',
          shortLabel: 'Scope & critique',
          edgeLabel: 'Pushback',
          label: 'Pushing on my approach, deadlines, or priorities',
          description: 'Backseat-driving your work, labelling everything "URGENT", or expecting miracles by Friday.',
          next: 'q3-pushback'
        }
      ]
    },

    'q3-info': {
      id: 'q3-info',
      type: 'question',
      shortTitle: 'Already sent them the answer?',
      title: 'Have you literally already sent them this information?',
      helper: 'Check your Sent folder. You already know the answer.',
      choices: [
        {
          tag: 'Yes',
          shortLabel: 'Yes',
          label: 'Yes, it is sitting right there in their inbox',
          description: 'You wrote it out clearly in a previous email that they evidently did not read.',
          next: 'r8'
        },
        {
          tag: 'No',
          shortLabel: 'No',
          label: 'No, this is a fresh ask',
          description: 'You have not sent this yet, though that does not mean it belongs on your desk.',
          next: 'q4-delegate'
        }
      ]
    },

    'q4-delegate': {
      id: 'q4-delegate',
      type: 'question',
      shortTitle: 'Offloading their task, or didn’t look it up?',
      title: 'Are they offloading their own task, or just refusing to look it up?',
      helper: 'Spot the difference between "hot potato delegation" and "I haven’t tried searching once".',
      choices: [
        {
          tag: 'Offloading',
          shortLabel: 'Offloading',
          edgeLabel: 'Offload',
          label: 'They are trying to hand me their deliverable',
          description: 'A suspiciously vague "could you help with this?" that turns their job into your job.',
          next: 'r7'
        },
        {
          tag: 'Didn’t search',
          shortLabel: 'Didn’t look',
          edgeLabel: 'No search',
          label: 'They haven’t checked a single doc or search bar',
          description: 'The answer is sitting in the wiki, handbook, or top Google result, yet they asked you first.',
          next: 'r1'
        }
      ]
    },

    'q3-pushback': {
      id: 'q3-pushback',
      type: 'question',
      shortTitle: 'Unsolicited critique on your work?',
      title: 'Are they giving unsolicited advice on work you already stand behind?',
      helper: 'Separate backseat driving from unrealistic scheduling.',
      choices: [
        {
          tag: 'Yes',
          shortLabel: 'Yes',
          label: 'Yes, full backseat-driver mode',
          description: 'They have opinions on how you should have done something you already handled properly.',
          next: 'r4'
        },
        {
          tag: 'No',
          shortLabel: 'No',
          label: 'No, it is about urgency, scope, or timelines',
          description: 'They are pushing for faster turnaround, bigger scope, or dropping everything right now.',
          next: 'q4-priority'
        }
      ]
    },

    'q4-priority': {
      id: 'q4-priority',
      type: 'question',
      shortTitle: 'Fake emergency, or unrealistic scope?',
      title: 'Is this a manufactured emergency, or an impossible wish list?',
      helper: 'Pinpoint whether they are panicking over trivia or ignoring the laws of physics.',
      choices: [
        {
          tag: 'False alarm',
          shortLabel: 'Fake urgency',
          edgeLabel: 'Urgency',
          label: 'They are treating something minor as a five-alarm fire',
          description: 'Everything is marked "URGENT!!" regardless of whether it actually moves the needle.',
          next: 'r6'
        },
        {
          tag: 'Unrealistic',
          shortLabel: 'Unrealistic',
          edgeLabel: 'Scope',
          label: 'They want champagne results on a lemonade timeline',
          description: 'The brief, deadline, and available resources are living in completely different universes.',
          next: 'r3'
        }
      ]
    },

    /* -------------------- OUTCOMES (9 BRANCHES, 4 OPTIONS EACH) -------------------- */
    r5: {
      id: 'r5',
      type: 'outcome',
      category: 'time',
      shortTitle: 'The Calendar Shield',
      verdictTitle: 'The Calendar Shield',
      frostiness: 3,
      frostLabel: 'Brisk & Sensible',
      options: [
        {
          quote: "Before we add another call to everyone's diaries, it might be worth checking whether we can settle this over email.",
          subtext: "A quick message would sort this out without hijacking half an hour of everyone's day."
        },
        {
          quote: 'Could you share a brief outline of the agenda first so we can see whether a meeting is genuinely needed?',
          subtext: 'If you cannot summarise the point in two sentences, we definitely do not need twelve people on a call.'
        },
        {
          quote: "Given how full everyone's diaries are this week, let's try resolving this asynchronously before booking time in.",
          subtext: 'Nobody has a spare half hour for something we can settle in three messages.'
        },
        {
          quote: 'I suspect we can cover this much more quickly in a short email thread rather than pulling the whole group onto a call.',
          subtext: 'Please spare us all the calendar invite and just type out your question.'
        }
      ]
    },

    r2: {
      id: 'r2',
      type: 'outcome',
      category: 'time',
      shortTitle: 'The Closed Loop',
      verdictTitle: 'The Closed Loop',
      frostiness: 4,
      frostLabel: 'Glacial Restraint',
      options: [
        {
          quote: 'Once there are new developments to factor in, I will be glad to look at this again.',
          subtext: 'We went round this loop last week. Please bring fresh facts next time, or let it rest.'
        },
        {
          quote: 'Unless fresh evidence has come to light, I think we are best served sticking with the decision we already reached.',
          subtext: 'Nothing has changed since Tuesday, and repeating the same points will not change the outcome.'
        },
        {
          quote: 'We explored this thoroughly last time, so I would suggest we only reopen the conversation if the underlying facts change.',
          subtext: 'We already debated this for an hour. Asking again will not produce a different answer.'
        },
        {
          quote: 'For now our previous agreement still stands, though do flag if anything material shifts down the line.',
          subtext: 'This matter is closed until reality actually changes.'
        }
      ]
    },

    r9: {
      id: 'r9',
      type: 'outcome',
      category: 'time',
      shortTitle: 'The Gentle Gavel',
      verdictTitle: 'The Gentle Gavel',
      frostiness: 3,
      frostLabel: 'Crisp & Executive',
      options: [
        {
          quote: "To make sure we respect everyone's schedule, let's bring this to a close and confirm the next steps.",
          subtext: 'Please wrap this up, as the rest of us still have day jobs to do.'
        },
        {
          quote: 'Conscious of the clock, shall we draw a line under this discussion and agree on who is taking the actions?',
          subtext: "We have been talking in circles for twenty minutes. Let's end this mercifully."
        },
        {
          quote: "In the interest of giving everyone back a few minutes before their next commitment, let's summarise and finish up.",
          subtext: 'Please stop talking so we can all escape to our actual work.'
        },
        {
          quote: "I think we have covered the key points here, so let's capture the final actions and let everyone get back to their afternoon.",
          subtext: 'Everything useful was said ten minutes ago. Time to call it.'
        }
      ]
    },

    r8: {
      id: 'r8',
      type: 'outcome',
      category: 'info',
      shortTitle: 'The Classic Receipt',
      verdictTitle: 'The Classic Receipt',
      frostiness: 5,
      frostLabel: 'Arctic Politeness',
      options: [
        {
          quote: 'For ease of reference, the full details are set out in the message I sent over earlier.',
          subtext: 'Please scroll up and read the thorough reply I have already written for you.'
        },
        {
          quote: 'I have forwarded my earlier note below so you have all the figures to hand in one place.',
          subtext: 'It has been sitting unread in your inbox since Monday morning.'
        },
        {
          quote: 'Everything you are asking about is covered in my previous update; do let me know if any specific point needs further clarification.',
          subtext: 'Try reading the email I already sent before asking me to type it all out a second time.'
        },
        {
          quote: 'To save us duplicating effort, you will find the complete breakdown in the email I shared with you earlier this week.',
          subtext: 'I spent twenty minutes writing that answer once, and I have no intention of writing it twice.'
        }
      ]
    },

    r7: {
      id: 'r7',
      type: 'outcome',
      category: 'info',
      shortTitle: 'The Boundary Bounce',
      verdictTitle: 'The Boundary Bounce',
      frostiness: 4,
      frostLabel: 'Velvet Steel',
      options: [
        {
          quote: 'I am glad to offer advice along the way, though this piece of work sits firmly within your remit.',
          subtext: 'Nice attempt at passing the parcel, but this deliverable is still yours.'
        },
        {
          quote: 'I can certainly sense-check a draft once you have pulled it together, as you are best placed to lead on this.',
          subtext: 'You do the actual work first, and then I will happily glance over it.'
        },
        {
          quote: 'While I am happy to provide input where helpful, the responsibility for delivering this needs to stay with your team.',
          subtext: 'Helping out does not mean quietly adopting your entire to-do list.'
        },
        {
          quote: 'I am afraid my bandwidth is committed elsewhere, so I will leave this in your capable hands to take forward.',
          subtext: 'That is your job, not mine, and I am politely handing it straight back.'
        }
      ]
    },

    r1: {
      id: 'r1',
      type: 'outcome',
      category: 'info',
      shortTitle: 'The Polite "Google It"',
      verdictTitle: 'The Polite "Google It"',
      frostiness: 4,
      frostLabel: 'Chilly Diplomacy',
      options: [
        {
          quote: 'It is worth having a quick look through the shared documentation first, and then do let me know if anything remains unclear.',
          subtext: 'The answer is sitting in the handbook or the top search result. Please try looking first.'
        },
        {
          quote: 'You should find a straightforward answer in the team handbook, which is usually the quickest place to start.',
          subtext: 'It would have taken you less time to search the wiki than to message me.'
        },
        {
          quote: 'Before we spend time digging into this together, could you check the existing guidance and let me know what is still missing?',
          subtext: 'Please demonstrate even a tiny bit of self-service before treating me as a human search engine.'
        },
        {
          quote: 'Most of the details are already documented in our knowledge base, so I would recommend starting there first.',
          subtext: 'We wrote the documentation specifically so you would not have to ask this exact question.'
        }
      ]
    },

    r4: {
      id: 'r4',
      type: 'outcome',
      category: 'boundaries',
      shortTitle: 'The Diplomatic Deflection',
      verdictTitle: 'The Diplomatic Deflection',
      frostiness: 4,
      frostLabel: 'Polished Resolve',
      options: [
        {
          quote: 'Thank you for sharing your perspective; having weighed up the options, I will be proceeding as planned.',
          subtext: 'Your unsolicited advice has been noted and quietly set aside.'
        },
        {
          quote: 'I have taken your comments on board, though I remain confident that our current direction is the right one.',
          subtext: 'Thanks for the backseat driving, but I am keeping both hands on the wheel.'
        },
        {
          quote: 'It is always useful to hear another view, even when the evidence still points us towards the original approach.',
          subtext: 'I heard your opinion, compared it with the facts, and decided to carry on as before.'
        },
        {
          quote: 'I appreciate you taking the time to look over this, and I am satisfied that the existing solution meets the brief.',
          subtext: 'Nobody asked for a redesign, and the work is staying exactly as it is.'
        }
      ]
    },

    r6: {
      id: 'r6',
      type: 'outcome',
      category: 'boundaries',
      shortTitle: 'The Eisenhower Check',
      verdictTitle: 'The Eisenhower Check',
      frostiness: 4,
      frostLabel: 'Surgical Calm',
      options: [
        {
          quote: "Before we drop higher-priority work, let's be clear on what genuinely requires immediate action and what can wait.",
          subtext: 'Marking a routine request as urgent in capital letters does not turn it into a crisis.'
        },
        {
          quote: 'If we treat this as top priority today, could you confirm which of our agreed deliverables you would like us to pause?',
          subtext: 'Everything cannot be urgent at once, so pick what you want delayed.'
        },
        {
          quote: "To make sure we focus on the highest-impact items first, let's review how this ranks alongside our existing commitments.",
          subtext: 'Your minor panic does not automatically jump to the front of the queue.'
        },
        {
          quote: "Let's separate what is genuinely time-critical from what simply feels pressing so we can allocate effort sensibly.",
          subtext: 'Take a deep breath; nothing here is actually on fire.'
        }
      ]
    },

    r3: {
      id: 'r3',
      type: 'outcome',
      category: 'boundaries',
      shortTitle: 'The Reality Check',
      verdictTitle: 'The Reality Check',
      frostiness: 5,
      frostLabel: 'Sub-Zero Realism',
      options: [
        {
          quote: 'What is being asked goes well beyond what our current capacity and timeframe can realistically deliver.',
          subtext: 'You are asking for a five-star launch on a shoestring budget by Friday afternoon.'
        },
        {
          quote: 'Given our existing resources and deadline, we will need to either narrow the scope or extend the schedule.',
          subtext: 'You can have it fast, cheap, or comprehensive, but not all three at once.'
        },
        {
          quote: 'To deliver this to the standard you are expecting, we would need significantly more time or additional support on the team.',
          subtext: "Miracles are not currently included in this quarter's headcount."
        },
        {
          quote: 'I want to be upfront early on: the current brief is not achievable within the time and budget we have available.',
          subtext: "Let's acknowledge the laws of physics now rather than pretending on Thursday night."
        }
      ]
    }
  };

  /* Ordered list of all 9 outcomes (matches top-to-bottom flowchart order) */
  const OUTCOME_ORDER = ['r5', 'r2', 'r9', 'r8', 'r7', 'r1', 'r4', 'r6', 'r3'];

  /* ========================================================================
     APPLICATION STATE
     ======================================================================== */

  const state = {
    view: 'guided', // 'guided' | 'map' | 'library' | 'consultation'
    previousView: 'guided',
    currentId: ROOT_ID,
    history: [], // Array of { nodeId, choiceIndex, shortLabel }
    outcomeOptionIndex: {}, // Map of outcome nodeId -> active option index
    libraryFilter: 'all',
    toastTimer: null
  };

  /* ========================================================================
     DOM REFERENCES
     ======================================================================== */

  const dom = {
    brandReset: document.getElementById('brand-reset'),
    themeToggle: document.getElementById('theme-toggle'),
    tabs: Array.from(document.querySelectorAll('.view-tab')),
    panels: {
      guided: document.getElementById('view-guided'),
      map: document.getElementById('view-map'),
      library: document.getElementById('view-library'),
      consultation: document.getElementById('view-consultation')
    },
    heroIntro: document.getElementById('hero-intro'),
    trailSteps: document.getElementById('trail-steps'),
    btnBack: document.getElementById('btn-back'),
    btnRestart: document.getElementById('btn-restart'),
    stageContainer: document.getElementById('stage-container'),
    keyboardHint: document.getElementById('keyboard-hint'),
    flowchartCanvas: document.getElementById('flowchart-canvas'),
    flowchartSvg: document.getElementById('flowchart-svg'),
    flowchartNodes: document.getElementById('flowchart-nodes'),
    btnMapResetPath: document.getElementById('btn-map-reset-path'),
    libraryGrid: document.getElementById('library-grid'),
    filterPills: Array.from(document.querySelectorAll('.filter-pill')),
    consultationForm: document.getElementById('mktoForm_consultation'),
    consultationSuccess: document.getElementById('consultation-success'),
    btnConsultationReset: document.getElementById('btn-consultation-reset'),
    btnConsultationBack: document.getElementById('btn-consultation-back'),
    btnFooterConsultation: document.getElementById('btn-footer-consultation'),
    btnFooterReturn: document.getElementById('btn-footer-return'),
    toast: document.getElementById('toast')
  };

  /* ========================================================================
     TREE HELPERS
     ======================================================================== */

  /** Count how many outcome leaves remain reachable from a given node */
  function countReachableOutcomes(nodeId) {
    const node = NODES[nodeId];
    if (!node) return 0;
    if (node.type === 'outcome') return 1;
    return node.choices.reduce((sum, ch) => sum + countReachableOutcomes(ch.next), 0);
  }

  /** Find the exact history path from ROOT_ID to targetId via DFS */
  function findPathToNode(targetId, currentId = ROOT_ID, acc = []) {
    if (currentId === targetId) return acc;
    const node = NODES[currentId];
    if (!node || node.type !== 'question') return null;

    for (let i = 0; i < node.choices.length; i += 1) {
      const choice = node.choices[i];
      const nextAcc = acc.concat({
        nodeId: currentId,
        choiceIndex: i,
        shortLabel: choice.shortLabel
      });
      const found = findPathToNode(targetId, choice.next, nextAcc);
      if (found) return found;
    }
    return null;
  }

  /** Pick a random option index for an outcome node, avoiding an immediate repeat */
  function pickRandomOptionIndex(nodeId, excludeIndex) {
    const node = NODES[nodeId];
    if (!node || node.type !== 'outcome' || !Array.isArray(node.options) || node.options.length === 0) {
      return 0;
    }

    const total = node.options.length;
    let nextIndex = Math.floor(Math.random() * total);

    if (total > 1 && typeof excludeIndex === 'number' && excludeIndex >= 0 && excludeIndex < total) {
      const candidates = [];
      for (let i = 0; i < total; i += 1) {
        if (i !== excludeIndex) candidates.push(i);
      }
      nextIndex = candidates[Math.floor(Math.random() * candidates.length)];
    }

    state.outcomeOptionIndex[nodeId] = nextIndex;
    return nextIndex;
  }

  /** Get the currently active option object and metadata for an outcome node */
  function getCurrentOption(node) {
    const options = node && Array.isArray(node.options) ? node.options : [];
    if (options.length === 0) {
      return { option: { quote: '', subtext: '' }, index: 0, total: 0 };
    }
    if (typeof state.outcomeOptionIndex[node.id] !== 'number') {
      pickRandomOptionIndex(node.id);
    }
    const index = state.outcomeOptionIndex[node.id];
    return {
      option: options[index] || options[0],
      index,
      total: options.length
    };
  }

  /** Escape HTML safely */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     THEME (LIGHT DEFAULT / DARK MODE)
     ======================================================================== */

  function applyTheme(theme, persist) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    if (dom.themeToggle) {
      dom.themeToggle.setAttribute('aria-pressed', String(isDark));
      dom.themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      const labelEl = dom.themeToggle.querySelector('.theme-toggle-label');
      if (labelEl) {
        labelEl.textContent = isDark ? 'Light' : 'Dark';
      }
    }

    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
      } catch (err) {
        // Ignore storage errors in private/restricted browsing contexts
      }
    }
  }

  function initTheme() {
    let savedTheme = 'light';
    try {
      if (window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark') {
        savedTheme = 'dark';
      }
    } catch (err) {
      savedTheme = 'light';
    }
    applyTheme(savedTheme, false);
  }

  /* ========================================================================
     CLIPBOARD & TOAST
     ======================================================================== */

  function showToast(message) {
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    state.toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove('is-visible');
    }, 2400);
  }

  function copyText(text, successMsg) {
    const onSuccess = () => showToast(successMsg || 'Copied to clipboard');

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
        fallbackCopy(text, onSuccess);
      });
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (err) {
      showToast('Unable to copy automatically. Please select and copy instead.');
    }
    document.body.removeChild(textarea);
  }

  /* ========================================================================
     URL HASH SYNC
     ======================================================================== */

  function updateHashForState() {
    const node = NODES[state.currentId];
    let targetHash = '';
    if (node && node.type === 'outcome') {
      targetHash = `#result=${node.id}`;
    } else if (state.currentId !== ROOT_ID) {
      targetHash = `#step=${state.currentId}`;
    }

    if (window.location.hash !== targetHash) {
      if (targetHash) {
        window.history.replaceState(null, '', targetHash);
      } else {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  function restoreFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) {
      if (state.view === 'consultation') {
        state.view = state.previousView || 'guided';
      }
      return;
    }

    if (hash === 'consultation' || hash === 'consultation-form') {
      state.view = 'consultation';
      return;
    }

    const viewMatch = hash.match(/^view=(guided|map|library)$/i);
    if (viewMatch) {
      state.view = viewMatch[1].toLowerCase();
      return;
    }

    const match = hash.match(/^(result|step)=([a-z0-9-]+)$/i);
    if (!match) return;

    const targetId = match[2];
    if (!NODES[targetId]) return;

    const path = findPathToNode(targetId);
    if (path) {
      state.history = path;
      state.currentId = targetId;
      state.view = 'guided';
      if (NODES[targetId].type === 'outcome') {
        pickRandomOptionIndex(targetId, state.outcomeOptionIndex[targetId]);
      }
    }
  }

  /* ========================================================================
     NAVIGATION & STATE TRANSITIONS
     ======================================================================== */

  function setView(viewName) {
    if (!dom.panels[viewName]) return;
    if (viewName === 'consultation' && state.view !== 'consultation') {
      state.previousView = state.view;
    }
    state.view = viewName;

    dom.tabs.forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    Object.entries(dom.panels).forEach(([key, panel]) => {
      const active = key === viewName;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (dom.btnFooterConsultation) {
      dom.btnFooterConsultation.hidden = viewName === 'consultation';
    }
    if (dom.btnFooterReturn) {
      dom.btnFooterReturn.hidden = viewName !== 'consultation';
    }

    if (viewName === 'map') {
      renderFlowchartMap();
    }

    if (viewName === 'consultation') {
      if (window.location.hash !== '#consultation') {
        window.history.replaceState(null, '', '#consultation');
      }
    } else if (viewName === 'guided') {
      updateHashForState();
    } else if (window.location.hash === '#consultation' || window.location.hash.startsWith('#view=')) {
      window.history.replaceState(null, '', `#view=${viewName}`);
    }
  }

  function chooseOption(choiceIndex) {
    const node = NODES[state.currentId];
    if (!node || node.type !== 'question') return;

    const choice = node.choices[choiceIndex];
    if (!choice) return;

    state.history.push({
      nodeId: node.id,
      choiceIndex,
      shortLabel: choice.shortLabel
    });
    state.currentId = choice.next;
    if (NODES[choice.next] && NODES[choice.next].type === 'outcome') {
      pickRandomOptionIndex(choice.next, state.outcomeOptionIndex[choice.next]);
    }
    updateHashForState();
    renderGuided();
  }

  function jumpToHistoryIndex(index) {
    if (index < 0 || index >= state.history.length) return;
    const targetNodeId = state.history[index].nodeId;
    state.history = state.history.slice(0, index);
    state.currentId = targetNodeId;
    updateHashForState();
    renderGuided();
  }

  function jumpToNode(nodeId, switchToGuided) {
    if (!NODES[nodeId]) return;
    const path = findPathToNode(nodeId);
    if (!path) return;

    state.history = path;
    state.currentId = nodeId;
    if (NODES[nodeId].type === 'outcome') {
      pickRandomOptionIndex(nodeId, state.outcomeOptionIndex[nodeId]);
    }
    updateHashForState();
    renderGuided();

    if (switchToGuided) {
      setView('guided');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (state.view === 'map') {
      renderFlowchartMap();
    }
  }

  function stepBack() {
    if (state.history.length === 0) return;
    const previous = state.history.pop();
    state.currentId = previous.nodeId;
    updateHashForState();
    renderGuided();
  }

  function resetFlowchart() {
    state.history = [];
    state.currentId = ROOT_ID;
    updateHashForState();
    renderGuided();
    if (state.view === 'map') {
      renderFlowchartMap();
    }
  }

  /* ========================================================================
     CONSULTATION FORM (DEDICATED SPA VIEW, MARKETO-READY)
     ======================================================================== */

  function openConsultationView(focusInput) {
    setView('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (focusInput && dom.consultationForm && !dom.consultationForm.hidden) {
      const firstInput = dom.consultationForm.querySelector('#FirstName');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 150);
      }
    }
  }

  function returnFromConsultation() {
    const targetView = state.previousView && state.previousView !== 'consultation'
      ? state.previousView
      : 'guided';
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validateConsultationField(input) {
    const errorEl = document.getElementById(`error-${input.id}`);
    const val = input.value.trim();
    let message = '';

    if (!val) {
      message = 'This field is required.';
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      message = 'Please enter a valid business email address.';
    } else if (input.type === 'tel' && val.replace(/[^0-9]/g, '').length < 7) {
      message = 'Please enter a valid work phone number.';
    }

    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) {
      errorEl.textContent = message;
    }
    return !message;
  }

  function handleConsultationSubmit(event) {
    event.preventDefault();
    if (!dom.consultationForm) return;

    const inputs = Array.from(dom.consultationForm.querySelectorAll('input[required]'));
    let firstInvalid = null;

    inputs.forEach((input) => {
      const valid = validateConsultationField(input);
      if (!valid && !firstInvalid) {
        firstInvalid = input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    dom.consultationForm.hidden = true;
    if (dom.consultationSuccess) {
      dom.consultationSuccess.hidden = false;
    }
    showToast('Consultation request submitted');
  }

  /* ========================================================================
     RENDER: GUIDED VIEW (BREADCRUMB TRAIL + QUESTION / RESULT STAGE)
     ======================================================================== */

  function renderTrail() {
    const currentNode = NODES[state.currentId];
    const hasProgress = state.history.length > 0;

    dom.btnBack.disabled = !hasProgress;
    dom.btnRestart.disabled = !hasProgress;
    dom.heroIntro.classList.toggle('is-compact', hasProgress);

    const items = [];

    if (!hasProgress) {
      items.push(`
        <li>
          <span class="trail-chip is-current">Step 1 · Start</span>
        </li>
      `);
    } else {
      state.history.forEach((entry, idx) => {
        items.push(`
          <li>
            <button type="button" class="trail-chip" data-history-index="${idx}" title="Jump back to step ${idx + 1}">
              <span>Q${idx + 1}:</span>
              <span class="trail-chip-answer">${escapeHtml(entry.shortLabel)}</span>
            </button>
          </li>
          <li class="trail-arrow" aria-hidden="true">&rarr;</li>
        `);
      });

      if (currentNode.type === 'outcome') {
        items.push(`
          <li>
            <span class="trail-chip is-result">${escapeHtml(currentNode.verdictTitle)}</span>
          </li>
        `);
      } else {
        items.push(`
          <li>
            <span class="trail-chip is-current">Q${state.history.length + 1} · Current</span>
          </li>
        `);
      }
    }

    dom.trailSteps.innerHTML = items.join('');
  }

  function renderQuestionCard(node) {
    const stepNum = state.history.length + 1;
    const remaining = countReachableOutcomes(node.id);

    const choicesHtml = node.choices
      .map(
        (choice, index) => `
          <button type="button" class="choice-card" data-choice-index="${index}">
            <div class="choice-top">
              <span class="choice-tag">${escapeHtml(choice.tag)}</span>
              <span class="choice-key" aria-hidden="true">${index + 1}</span>
            </div>
            <span class="choice-label">${escapeHtml(choice.label)}</span>
            <span class="choice-desc">${escapeHtml(choice.description)}</span>
          </button>
        `
      )
      .join('');

    dom.stageContainer.innerHTML = `
      <article class="question-card" aria-label="Question ${stepNum}">
        <div class="question-meta">
          <span class="step-badge">Question ${stepNum}</span>
          <span class="remaining-badge">${remaining} possible ${remaining === 1 ? 'response' : 'responses'} ahead</span>
        </div>
        <h2 class="question-title">${escapeHtml(node.title)}</h2>
        <p class="question-helper">${escapeHtml(node.helper)}</p>
        <div class="choices-grid">
          ${choicesHtml}
        </div>
      </article>
    `;

    dom.keyboardHint.innerHTML =
      'Tip: Press <kbd>1</kbd> or <kbd>2</kbd> to choose, <kbd>Backspace</kbd> to step back, or <kbd>R</kbd> to restart.';
  }

  function renderResultCard(node) {
    const cat = CATEGORIES[node.category];
    const { option, index, total } = getCurrentOption(node);

    const pipsHtml = Array.from({ length: 5 }, (_, i) => {
      const filled = i < node.frostiness ? 'is-filled' : '';
      return `<span class="frost-pip ${filled}"></span>`;
    }).join('');

    dom.stageContainer.innerHTML = `
      <article class="result-card" style="--result-accent: ${cat.accent};" aria-label="Recommended diplomatic response">
        <div class="result-top-bar">
          <span class="category-pill ${cat.className}">${escapeHtml(cat.label)}</span>
          <div class="frost-meter" title="Diplomatic frostiness: ${node.frostiness} out of 5">
            <span>${escapeHtml(node.frostLabel)}</span>
            <span class="frost-pips" aria-label="${node.frostiness} out of 5">${pipsHtml}</span>
          </div>
        </div>

        <div class="result-verdict-row">
          <p class="result-verdict-name">
            Recommended response · ${escapeHtml(node.verdictTitle)}
            <span class="result-option-counter" id="result-option-counter">Option ${index + 1} of ${total}</span>
          </p>
          <button
            type="button"
            class="btn-refresh"
            id="btn-refresh-result"
            title="Show another response for this branch"
            aria-label="Spin for another response"
          >
            <svg class="refresh-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="23 4 23 10 17 10"></polyline>
              <polyline points="1 20 1 14 7 14"></polyline>
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
            </svg>
            <span>Another option</span>
          </button>
        </div>

        <div class="quote-box" id="result-quote-box">
          <blockquote class="quote-text" id="result-quote-preview">${escapeHtml(option.quote)}</blockquote>
        </div>

        <div class="subtext-box" id="result-subtext-box">
          <span class="subtext-icon" aria-hidden="true">&#128172;</span>
          <div>
            <div class="subtext-label">What you actually mean</div>
            <div class="subtext-text" id="result-subtext-preview">“${escapeHtml(option.subtext)}”</div>
          </div>
        </div>

        <div class="result-actions">
          <button type="button" class="btn-primary" id="btn-copy-result">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            Copy response
          </button>
          <button type="button" class="btn-secondary" id="btn-share-result">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            Copy link
          </button>
          <button type="button" class="btn-secondary" id="btn-view-on-map">
            View path on flowchart
          </button>
          <span class="result-actions-spacer"></span>
          <button type="button" class="btn-ghost" id="btn-result-restart">
            Try another scenario
          </button>
        </div>
      </article>
    `;

    dom.keyboardHint.innerHTML =
      'Tip: Press <kbd>C</kbd> to copy, <kbd>S</kbd> for another option, <kbd>Backspace</kbd> to step back, or <kbd>R</kbd> to start again.';
  }

  function spinResultOption() {
    const node = NODES[state.currentId];
    if (!node || node.type !== 'outcome') return;

    const currentIdx = state.outcomeOptionIndex[node.id];
    pickRandomOptionIndex(node.id, currentIdx);
    const { option, index, total } = getCurrentOption(node);

    const quoteEl = document.getElementById('result-quote-preview');
    const subtextEl = document.getElementById('result-subtext-preview');
    const counterEl = document.getElementById('result-option-counter');
    const refreshBtn = document.getElementById('btn-refresh-result');
    const quoteBox = document.getElementById('result-quote-box');
    const subtextBox = document.getElementById('result-subtext-box');

    if (quoteEl) quoteEl.textContent = option.quote;
    if (subtextEl) subtextEl.textContent = `“${option.subtext}”`;
    if (counterEl) counterEl.textContent = `Option ${index + 1} of ${total}`;

    if (refreshBtn) {
      refreshBtn.classList.remove('is-spinning');
      void refreshBtn.offsetWidth;
      refreshBtn.classList.add('is-spinning');
    }

    [quoteBox, subtextBox].forEach((el) => {
      if (!el) return;
      el.classList.remove('is-refreshed');
      void el.offsetWidth;
      el.classList.add('is-refreshed');
    });

    renderLibrary();
  }

  function renderGuided() {
    renderTrail();
    const node = NODES[state.currentId];
    if (!node) return;

    if (node.type === 'question') {
      renderQuestionCard(node);
    } else {
      renderResultCard(node);
    }
  }

  /* ========================================================================
     RENDER: FULL INTERACTIVE VISUAL FLOWCHART (TIDY LEFT-TO-RIGHT TREE)
     ======================================================================== */

  function computeTreeLayout() {
    const COL_STEP = 256;
    const ROW_STEP = 98;
    const PAD_X = 18;
    const PAD_Y = 20;
    const Q_WIDTH = 172;
    const O_WIDTH = 206;
    const NODE_HEIGHT = 78;

    let nextLeafRow = 0;
    const positions = {};

    function assign(nodeId, depth) {
      const node = NODES[nodeId];
      if (node.type === 'outcome') {
        const row = nextLeafRow;
        nextLeafRow += 1;
        positions[nodeId] = {
          node,
          depth,
          row,
          x: PAD_X + depth * COL_STEP,
          y: PAD_Y + row * ROW_STEP,
          width: O_WIDTH,
          height: NODE_HEIGHT
        };
        return row;
      }

      const childRows = node.choices.map((ch) => assign(ch.next, depth + 1));
      const midRow = (childRows[0] + childRows[childRows.length - 1]) / 2;

      positions[nodeId] = {
        node,
        depth,
        row: midRow,
        x: PAD_X + depth * COL_STEP,
        y: PAD_Y + midRow * ROW_STEP,
        width: Q_WIDTH,
        height: NODE_HEIGHT
      };
      return midRow;
    }

    assign(ROOT_ID, 0);

    let maxX = 0;
    let maxY = 0;
    Object.values(positions).forEach((pos) => {
      maxX = Math.max(maxX, pos.x + pos.width);
      maxY = Math.max(maxY, pos.y + pos.height);
    });

    return {
      positions,
      canvasWidth: maxX + PAD_X,
      canvasHeight: maxY + PAD_Y
    };
  }

  function getActivePathSets() {
    const activeNodes = new Set();
    const activeEdges = new Set();

    if (state.history.length > 0) {
      state.history.forEach((entry, i) => {
        activeNodes.add(entry.nodeId);
        const nextId =
          i + 1 < state.history.length ? state.history[i + 1].nodeId : state.currentId;
        activeEdges.add(`${entry.nodeId}->${nextId}`);
      });
      activeNodes.add(state.currentId);
    }

    return { activeNodes, activeEdges };
  }

  function renderFlowchartMap() {
    const { positions, canvasWidth, canvasHeight } = computeTreeLayout();
    const { activeNodes, activeEdges } = getActivePathSets();

    dom.btnMapResetPath.hidden = activeNodes.size === 0;

    dom.flowchartCanvas.style.width = `${canvasWidth}px`;
    dom.flowchartCanvas.style.height = `${canvasHeight}px`;
    dom.flowchartSvg.setAttribute('viewBox', `0 0 ${canvasWidth} ${canvasHeight}`);

    const svgEdges = [];
    const svgLabels = [];
    const nodeButtons = [];

    Object.values(positions).forEach((pos) => {
      const { node } = pos;
      const isHighlighted = activeNodes.has(node.id);

      if (node.type === 'question') {
        node.choices.forEach((choice) => {
          const target = positions[choice.next];
          const edgeKey = `${node.id}->${choice.next}`;
          const edgeHighlighted = activeEdges.has(edgeKey);

          const x1 = pos.x + pos.width;
          const y1 = pos.y + pos.height / 2;
          const x2 = target.x;
          const y2 = target.y + target.height / 2;
          const dx = (x2 - x1) * 0.52;

          const pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

          svgEdges.push(
            `<path class="flow-edge ${edgeHighlighted ? 'is-highlighted' : ''}" d="${pathD}"></path>`
          );

          // Place crisp branch label at the midpoint of the curve
          const lx = x1 + (x2 - x1) * 0.5;
          const ly = y1 + (y2 - y1) * 0.5;
          const labelText = choice.edgeLabel || choice.shortLabel;
          const pillW = Math.max(34, labelText.length * 6.0 + 12);
          const pillH = 18;

          svgLabels.push(`
            <g>
              <rect
                class="flow-edge-label-bg ${edgeHighlighted ? 'is-highlighted' : ''}"
                x="${lx - pillW / 2}"
                y="${ly - pillH / 2}"
                width="${pillW}"
                height="${pillH}"
                rx="9"
              ></rect>
              <text class="flow-edge-label ${edgeHighlighted ? 'is-highlighted' : ''}" x="${lx}" y="${ly}">
                ${escapeHtml(labelText)}
              </text>
            </g>
          `);
        });
      }

      const isOutcome = node.type === 'outcome';
      const catClass = isOutcome ? CATEGORIES[node.category].className : '';
      const kicker = isOutcome ? node.verdictTitle : `Question`;
      const activeQuote = isOutcome ? getCurrentOption(node).option.quote : '';
      const bodyText = isOutcome ? `“${activeQuote}”` : node.shortTitle;

      nodeButtons.push(`
        <button
          type="button"
          class="flow-node ${isOutcome ? 'is-outcome' : 'is-question'} ${catClass} ${isHighlighted ? 'is-highlighted' : ''}"
          data-map-node-id="${node.id}"
          style="left:${pos.x}px; top:${pos.y}px; width:${pos.width}px; height:${pos.height}px;"
          title="${escapeHtml(isOutcome ? activeQuote : node.title)}"
        >
          <span class="flow-node-kicker">${escapeHtml(kicker)}</span>
          <span class="flow-node-title">${escapeHtml(truncateText(bodyText, isOutcome ? 66 : 56))}</span>
        </button>
      `);
    });

    // Draw edges first, then label pills on top
    dom.flowchartSvg.innerHTML = svgEdges.join('') + svgLabels.join('');
    dom.flowchartNodes.innerHTML = nodeButtons.join('');
  }

  function truncateText(text, maxLen) {
    if (text.length <= maxLen) return text;
    return `${text.slice(0, maxLen - 1).trimEnd()}…`;
  }

  /* ========================================================================
     RENDER: ALL 9 RESPONSES LIBRARY
     ======================================================================== */

  function renderLibrary() {
    const filteredIds = OUTCOME_ORDER.filter((id) => {
      if (state.libraryFilter === 'all') return true;
      return NODES[id].category === state.libraryFilter;
    });

    const cardsHtml = filteredIds
      .map((id) => {
        const node = NODES[id];
        const cat = CATEGORIES[node.category];
        const { option } = getCurrentOption(node);

        return `
          <article class="library-card" style="--card-accent: ${cat.accent};">
            <div class="library-card-head">
              <span class="category-pill ${cat.className}">${escapeHtml(cat.label)}</span>
            </div>
            <blockquote class="library-quote">“${escapeHtml(option.quote)}”</blockquote>
            <p class="library-subtext">
              <strong>Subtext:</strong> ${escapeHtml(option.subtext)}
            </p>
            <div class="library-card-actions">
              <button type="button" class="btn-primary btn-sm" data-lib-copy="${node.id}">
                Copy quote
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    dom.libraryGrid.innerHTML = cardsHtml;
  }

  /* ========================================================================
     EVENT LISTENERS
     ======================================================================== */

  function bindEvents() {
    // Brand click resets to Start in Guided view
    dom.brandReset.addEventListener('click', (event) => {
      event.preventDefault();
      resetFlowchart();
      setView('guided');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Theme toggle (Light default / Dark)
    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        applyTheme(isDark ? 'light' : 'dark', true);
      });
    }

    // Top view tabs
    dom.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setView(tab.dataset.view);
      });
    });

    // Guided controls
    dom.btnBack.addEventListener('click', stepBack);
    dom.btnRestart.addEventListener('click', resetFlowchart);

    // Breadcrumb chip rewind
    dom.trailSteps.addEventListener('click', (event) => {
      const chip = event.target.closest('button[data-history-index]');
      if (!chip) return;
      jumpToHistoryIndex(Number(chip.dataset.historyIndex));
    });

    // Stage delegation (choice cards, copy/share/map buttons)
    dom.stageContainer.addEventListener('click', (event) => {
      const choiceBtn = event.target.closest('button[data-choice-index]');
      if (choiceBtn) {
        chooseOption(Number(choiceBtn.dataset.choiceIndex));
        return;
      }

      if (event.target.closest('#btn-refresh-result')) {
        spinResultOption();
        return;
      }

      if (event.target.closest('#btn-copy-result')) {
        const node = NODES[state.currentId];
        if (node && node.type === 'outcome') {
          copyText(getCurrentOption(node).option.quote, 'Response copied to clipboard');
        }
        return;
      }

      if (event.target.closest('#btn-share-result')) {
        const node = NODES[state.currentId];
        if (node && node.type === 'outcome') {
          updateHashForState();
          copyText(window.location.href, 'Direct link copied to clipboard');
        }
        return;
      }

      if (event.target.closest('#btn-view-on-map')) {
        setView('map');
        return;
      }

      if (event.target.closest('#btn-result-restart')) {
        resetFlowchart();
      }
    });

    // Flowchart map clicks
    dom.flowchartNodes.addEventListener('click', (event) => {
      const nodeBtn = event.target.closest('button[data-map-node-id]');
      if (!nodeBtn) return;
      jumpToNode(nodeBtn.dataset.mapNodeId, true);
    });

    dom.btnMapResetPath.addEventListener('click', () => {
      resetFlowchart();
      renderFlowchartMap();
    });

    // Library category filters
    dom.filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.libraryFilter = pill.dataset.filter;
        dom.filterPills.forEach((p) => {
          p.classList.toggle('is-active', p === pill);
        });
        renderLibrary();
      });
    });

    // Library card buttons
    dom.libraryGrid.addEventListener('click', (event) => {
      const copyBtn = event.target.closest('button[data-lib-copy]');
      if (copyBtn) {
        const node = NODES[copyBtn.dataset.libCopy];
        if (node) {
          copyText(getCurrentOption(node).option.quote, 'Quote copied to clipboard');
        }
      }
    });

    // Keyboard shortcuts in Guided mode
    document.addEventListener('keydown', (event) => {
      if (state.view !== 'guided') return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const node = NODES[state.currentId];
      if (!node) return;

      if (node.type === 'question') {
        if (event.key === '1') {
          event.preventDefault();
          chooseOption(0);
        } else if (event.key === '2') {
          event.preventDefault();
          chooseOption(1);
        }
      } else if (node.type === 'outcome' && (event.key === 'c' || event.key === 'C')) {
        event.preventDefault();
        copyText(getCurrentOption(node).option.quote, 'Response copied to clipboard');
      } else if (node.type === 'outcome' && (event.key === 's' || event.key === 'S')) {
        event.preventDefault();
        spinResultOption();
      }

      if (event.key === 'Backspace' && state.history.length > 0) {
        event.preventDefault();
        stepBack();
      } else if ((event.key === 'r' || event.key === 'R') && state.history.length > 0) {
        event.preventDefault();
        resetFlowchart();
      }
    });

    // Consultation SPA view navigation & form handling
    if (dom.btnFooterConsultation) {
      dom.btnFooterConsultation.addEventListener('click', (event) => {
        event.preventDefault();
        openConsultationView(true);
      });
    }

    if (dom.btnConsultationBack) {
      dom.btnConsultationBack.addEventListener('click', returnFromConsultation);
    }

    if (dom.btnFooterReturn) {
      dom.btnFooterReturn.addEventListener('click', returnFromConsultation);
    }

    if (dom.consultationForm) {
      dom.consultationForm.addEventListener('submit', handleConsultationSubmit);
      dom.consultationForm.addEventListener('input', (event) => {
        const input = event.target.closest('input[required]');
        if (input && input.classList.contains('is-invalid')) {
          validateConsultationField(input);
        }
      });
    }

    if (dom.btnConsultationReset) {
      dom.btnConsultationReset.addEventListener('click', () => {
        if (dom.consultationForm) {
          dom.consultationForm.reset();
          dom.consultationForm.hidden = false;
          dom.consultationForm.querySelectorAll('input[required]').forEach((input) => {
            input.classList.remove('is-invalid');
            input.setAttribute('aria-invalid', 'false');
            const err = document.getElementById(`error-${input.id}`);
            if (err) err.textContent = '';
          });
        }
        if (dom.consultationSuccess) {
          dom.consultationSuccess.hidden = true;
        }
      });
    }

    // Handle manual hash navigation
    window.addEventListener('hashchange', () => {
      restoreFromHash();
      setView(state.view);
      renderGuided();
    });
  }

  /* ========================================================================
     INITIALISE
     ======================================================================== */

  initTheme();
  restoreFromHash();
  bindEvents();
  renderGuided();
  renderLibrary();
  if (state.view !== 'guided') {
    setView(state.view);
  }
})();
