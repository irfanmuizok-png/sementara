/* =========================================================
   SYZORA NEXUS — Master Script
   Animations, cursor, particles, countdown, FAQ, forms…
   ========================================================= */

(() => {
  'use strict';

  /* ============== PRELOADER ============== */
  window.addEventListener('load', () => {
    setTimeout(() => {
      const p = document.getElementById('preloader');
      if (p) p.classList.add('gone');
      document.body.classList.add('loaded');
    }, 1100);
  });

  /* ============== CUSTOM CURSOR ============== */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && window.matchMedia('(min-width: 901px)').matches) {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(tick);
    };
    tick();

    document.querySelectorAll('a, button, .feature, .game-card, .gallery-item, .faq-q, input, textarea, select, .plan-card, .tourney-card').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* ============== PARTICLES BG ============== */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, parts = [];
    const COUNT = window.innerWidth < 700 ? 35 : 75;
    const COLORS = ['#a855f7', '#d946ef', '#06e7ff', '#c084fc'];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.8 + 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * 0.5 + 0.2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < 130) {
            ctx.strokeStyle = `rgba(168,85,247,${0.18 * (1 - d / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(parts[i].x, parts[i].y);
            ctx.lineTo(parts[j].x, parts[j].y);
            ctx.stroke();
          }
        }
      }

      parts.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.c;
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      requestAnimationFrame(draw);
    };

    draw();
  }

  /* ============== NAV SCROLL + MOBILE TOGGLE ============== */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;

    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll);
  onScroll();

  const toggleBtn = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  if (toggleBtn && navList) {
    toggleBtn.addEventListener('click', () => {
      navList.classList.toggle('open');
    });

    document.querySelectorAll('.has-sub > .nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 1100) {
          e.preventDefault();

          document.querySelectorAll('.has-sub.open').forEach(openItem => {
            if (openItem !== link.parentElement) {
              openItem.classList.remove('open');
            }
          });

          link.parentElement.classList.toggle('open');
        }
      });
    });
  }

  /* ============== SUBMENU HOVER ============== */
  document.querySelectorAll('.has-sub').forEach(item => {
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1100) {
        document.querySelectorAll('.has-sub.open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('open');
          }
        });

        item.classList.add('open');
      }
    });

    item.addEventListener('mouseleave', () => {
      if (window.innerWidth > 1100) {
        item.classList.remove('open');
      }
    });
  });

  /* ============== REVEAL-ON-SCROLL FALLBACK ============== */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(r => io.observe(r));
  }

  /* ============== AOS INIT ============== */
  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  /* ============== GSAP ANIMATIONS ============== */
  if (window.gsap) {
    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (document.querySelector('.hero')) {
      const tl = gsap.timeline({ delay: 1.0 });

      tl.from('.hero-tag', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
      .from('.hero-title .line', {
        y: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power4.out'
      }, '-=0.4')
      .from('.hero-sub', {
        y: 30,
        opacity: 0,
        duration: 0.7
      }, '-=0.5')
      .from('.hero-actions .btn', {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6
      }, '-=0.4')
      .from('.hero-stats .stat', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6
      }, '-=0.4')
      .from('.console-card', {
        x: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out'
      }, '-=1');
    }

    if (window.ScrollTrigger) {
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      document.querySelectorAll('[data-counter]').forEach(el => {
        const target = parseFloat(el.dataset.counter);
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
        const obj = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = obj.val
                  .toFixed(decimals)
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              }
            });
          }
        });
      });

      gsap.utils.toArray('.gsap-fade').forEach(el => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%'
          }
        });
      });

      document.querySelectorAll('.progress .fill').forEach(bar => {
        const w = bar.dataset.width || '0%';

        ScrollTrigger.create({
          trigger: bar,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            bar.style.width = w;
          }
        });
      });
    }
  }

  /* ============== FAQ TOGGLE ============== */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');

    if (q) {
      q.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
        });

        if (!wasActive) {
          item.classList.add('active');
        }
      });
    }
  });

  /* ============== COUNTDOWN ============== */
  const cd = document.querySelector('[data-countdown]');

  if (cd) {
    const target = new Date(cd.dataset.countdown).getTime();
    const $d = cd.querySelector('[data-d]');
    const $h = cd.querySelector('[data-h]');
    const $m = cd.querySelector('[data-m]');
    const $s = cd.querySelector('[data-s]');

    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, target - now);

      const d = Math.floor(diff / 86400000);
      diff -= d * 86400000;

      const h = Math.floor(diff / 3600000);
      diff -= h * 3600000;

      const m = Math.floor(diff / 60000);
      diff -= m * 60000;

      const s = Math.floor(diff / 1000);

      if ($d) $d.textContent = String(d).padStart(2, '0');
      if ($h) $h.textContent = String(h).padStart(2, '0');
      if ($m) $m.textContent = String(m).padStart(2, '0');
      if ($s) $s.textContent = String(s).padStart(2, '0');
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ============== FORM SUBMIT ============== */
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', async (e) => {
      const msg = form.querySelector('.form-msg');
      const action = form.getAttribute('action');

      if (action && action.includes('formspree.io')) {
        e.preventDefault();

        try {
          const res = await fetch(action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
              'Accept': 'application/json'
            }
          });

          if (res.ok) {
            form.reset();

            if (msg) {
              msg.textContent = '✓ TRANSMISSION RECEIVED. We\'ll be in touch shortly.';
              msg.classList.add('show');
            }
          } else {
            if (msg) {
              msg.textContent = '⚠ Something went sideways. Please try again.';
              msg.classList.add('show');
            }
          }
        } catch {
          if (msg) {
            msg.textContent = '⚠ Network issue. Please try again.';
            msg.classList.add('show');
          }
        }
      } else {
        e.preventDefault();
        form.reset();

        if (msg) {
          msg.textContent = '✓ TRANSMISSION RECEIVED. We\'ll get back to you on the channel provided.';
          msg.classList.add('show');
        }
      }
    });
  });

  /* ============== GALLERY LIGHTBOX ============== */
  const lb = document.querySelector('.lightbox');

  if (lb) {
    const lbImg = lb.querySelector('img');

    document.querySelectorAll('.gallery-item img').forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lb.classList.add('open');
      });
    });

    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('close')) {
        lb.classList.remove('open');
      }
    });
  }

  /* ============== MAGNETIC BUTTONS ============== */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;

      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ============== TYPING EFFECT ============== */
  document.querySelectorAll('[data-typing]').forEach(el => {
    const words = el.dataset.typing.split('|');
    let i = 0;
    let j = 0;
    let del = false;
    const speed = 90;
    const pause = 1400;

    const loop = () => {
      const w = words[i];
      el.textContent = w.substring(0, j);

      if (!del && j < w.length) {
        j++;
        setTimeout(loop, speed);
      } else if (del && j > 0) {
        j--;
        setTimeout(loop, speed / 2);
      } else {
        del = !del;

        if (!del) {
          i = (i + 1) % words.length;
        }

        setTimeout(loop, pause);
      }
    };

    loop();
  });

  /* ============== TILT EFFECT ============== */
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;

      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  /* ============== ACTIVE NAV BASED ON PAGE ============== */
  const path = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-list a').forEach(a => {
    const href = a.getAttribute('href');

    if (
      href === path ||
      (path === '' && href === 'index.html') ||
      (path === 'index.html' && href === 'index.html')
    ) {
      a.classList.add('active');

      const parent = a.closest('.has-sub');
      if (parent) {
        parent.querySelector('.nav-link').classList.add('active');
      }
    }
  });

  /* ============== SMOOTH ANCHOR ============== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');

      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();

        document.querySelector(id).scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* ============== SYZORA BACKEND AUTH + DASHBOARD DATA ============== */
  const SN_TOKEN_KEY = 'syzoraAuthToken';

  const snGetToken = () => localStorage.getItem(SN_TOKEN_KEY) || '';
  const snSetToken = (token) => localStorage.setItem(SN_TOKEN_KEY, token);
  const snClearToken = () => localStorage.removeItem(SN_TOKEN_KEY);

  const snNormalizeEmail = (email) => String(email || '').trim().toLowerCase();

  const snEscape = (value) => String(value || '').replace(/[&<>'"]/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[ch]));

  const snInitials = (name) => {
    const parts = String(name || 'SN').trim().split(/\s+/).filter(Boolean);
    return (parts[0]?.[0] || 'S').toUpperCase() + (parts[1]?.[0] || parts[0]?.[1] || 'N').toUpperCase();
  };

  const snFirstName = (name) => String(name || 'Player').trim().split(/\s+/)[0] || 'Player';

  const snApi = async (endpoint, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };
    const token = snGetToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(endpoint, {
      ...options,
      headers
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.error || 'Request failed. Please try again.');
    }

    return data;
  };

  const snGetCurrentAccount = async () => {
    if (!snGetToken()) return null;
    try {
      const data = await snApi('/api/auth/me');
      return data.account || null;
    } catch {
      snClearToken();
      return null;
    }
  };

  const snSetMessage = (message, type = 'show') => {
    const box = document.getElementById('authMessage');
    if (!box) return;
    box.textContent = message;
    box.className = 'auth-message ' + type;
  };

  const snSwitchAuthPanel = (targetId) => {
    document.querySelectorAll('.auth-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.auth-tab').forEach(tab => tab.classList.remove('active'));
    const target = document.getElementById(targetId);
    const btn = document.querySelector(`[data-auth-target="${targetId}"]`);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
  };

  const snUpdateText = (selector, value) => {
    document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
  };

  const snTierShort = (tier) => String(tier || 'Bronze').split(' ')[0].toUpperCase();

  const snStatusTag = (status) => {
    const s = String(status || 'Pending');
    const cls = s === 'Confirmed' ? 'lime' : s === 'Cancelled' ? 'pink' : 'violet';
    return `<span class="tag ${cls}">${snEscape(s.toUpperCase())}</span>`;
  };

  const snFormatDateTime = (date, time) => {
    if (!date && !time) return '—';
    return `${snEscape(date || 'No date')}<br /><span style="color:var(--text-mute);">${snEscape(time || 'No time')}</span>`;
  };

  const snRenderUserDashboard = async (account) => {
    let userBookings = [];
    let userTournaments = [];
    try {
      const [bData, tData] = await Promise.all([
        snApi('/api/bookings').catch(() => ({ bookings: [] })),
        snApi('/api/tournaments/mine').catch(() => ({ registrations: [] }))
      ]);
      userBookings = bData.bookings || [];
      userTournaments = tData.registrations || [];
    } catch {
      userBookings = [];
      userTournaments = [];
    }

    snUpdateText('[data-user-initials]', snInitials(account.name));
    snUpdateText('[data-user-name]', account.name);
    snUpdateText('[data-user-firstname]', snFirstName(account.name));
    snUpdateText('[data-user-role]', `${snTierShort(account.tier)} MEMBER · CUSTOMER`);
    snUpdateText('[data-user-passport-name]', String(account.name || 'Customer').toUpperCase());
    snUpdateText('[data-user-passport-tier]', `TIER · ${snTierShort(account.tier)} · LVL 14`);
    snUpdateText('[data-user-plan]', snTierShort(account.tier));

    const count = document.getElementById('userBookingCount');
    if (count) count.textContent = userBookings.length;
    const tCount = document.getElementById('userTournamentCount');
    if (tCount) tCount.textContent = userTournaments.length;

    const tbody = document.getElementById('userBookingsBody');
    if (tbody) {
      if (!userBookings.length) {
        tbody.innerHTML = '<tr><td colspan="5">No booking yet. Click <strong>New Booking</strong> to reserve your session.</td></tr>';
      } else {
        tbody.innerHTML = userBookings.map(b => `
          <tr>
            <td>${snEscape(b.date)}</td>
            <td>${snEscape(b.console)}</td>
            <td>${snEscape(b.time)}</td>
            <td>${snEscape(b.hours)}</td>
            <td>${snStatusTag(b.status)}</td>
          </tr>
        `).join('');
      }
    }

    const tBody = document.getElementById('userTournamentsBody');
    if (tBody) {
      if (!userTournaments.length) {
        tBody.innerHTML = '<tr><td colspan="3">No tournament joined yet. Visit the <strong>Tournament Arena</strong> to register.</td></tr>';
      } else {
        tBody.innerHTML = userTournaments.map(t => `
          <tr>
            <td>${snEscape(new Date(t.createdAt).toLocaleDateString('en-MY'))}</td>
            <td>${snEscape(t.tournament)}</td>
            <td><span class="tag lime">${snEscape(String(t.status || 'Registered').toUpperCase())}</span></td>
          </tr>
        `).join('');
      }
    }

    const form = document.getElementById('userSettingsForm');
    if (form) {
      form.elements['name'].value = account.name || '';
      form.elements['gamerTag'].value = account.gamerTag || '';
      form.elements['email'].value = account.email || '';
      form.elements['phone'].value = account.phone || '';
      form.elements['favouriteConsole'].value = account.favouriteConsole || 'PlayStation 5';
      form.elements['notifications'].value = account.notifications || 'All (Email + SMS + Push)';
    }
  };

  const snRenderAnnouncements = (items = []) => {
    const list = document.getElementById('announcementList');
    if (!list) return;
    if (!items.length) {
      list.innerHTML = '<div class="announcement-item"><strong>No announcement yet</strong><p>Saved announcements will appear here for admin review.</p></div>';
      return;
    }
    list.innerHTML = items.map(item => `
      <div class="announcement-item">
        <strong>${snEscape(item.title)}</strong>
        <p>${snEscape(item.message)}</p>
        <span>${snEscape(item.priority)} · ${snEscape(item.date)}</span>
      </div>
    `).join('');
  };

  const snRenderAdminDashboard = async (account) => {
    let accounts = [];
    let bookings = [];
    let announcements = [];
    let tournaments = [];
    let messages = [];
    let events = [];
    let stats = null;

    try {
      const [accountsData, bookingsData, announcementsData, tournamentsData, messagesData, eventsData, statsData] = await Promise.all([
        snApi('/api/accounts'),
        snApi('/api/bookings'),
        snApi('/api/announcements'),
        snApi('/api/tournaments'),
        snApi('/api/contact'),
        snApi('/api/event-packages'),
        snApi('/api/admin/stats')
      ]);
      accounts = accountsData.accounts || [];
      bookings = bookingsData.bookings || [];
      announcements = announcementsData.announcements || [];
      tournaments = tournamentsData.registrations || [];
      messages = messagesData.messages || [];
      events = eventsData.enquiries || [];
      stats = statsData || null;
    } catch (err) {
      snSetMessage(err.message, 'error');
    }

    const users = accounts.filter(acc => acc.role === 'user');
    const pending = bookings.filter(b => b.status === 'Pending').length;

    snUpdateText('[data-admin-initials]', snInitials(account.name));
    snUpdateText('[data-admin-name]', account.name);
    snUpdateText('[data-admin-firstname]', snFirstName(account.name));
    snUpdateText('[data-admin-role]', `${account.department || 'STAFF'} · ADMIN`);

    const setStat = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setStat('adminUserCount', stats ? stats.totalUsers : users.length);
    setStat('adminBookingCount', stats ? stats.totalBookings : bookings.length);
    setStat('adminPendingCount', stats ? stats.pendingBookings : pending);
    setStat('adminConflictCount', stats ? (stats.conflictedBookings || 0) : 0);
    setStat('adminTournamentCount', stats ? stats.activeTournaments : new Set(tournaments.map(t => t.tournament)).size);
    setStat('adminMessageCount', stats ? stats.totalMessages : messages.length);
    setStat('adminRevenue', stats ? `RM ${stats.demoRevenue}` : `RM ${bookings.length * 75}`);

    // Render the dedicated conflict panel (fetched separately so it stays cheap).
    snRenderConflictPanel();

    const bookingBody = document.getElementById('adminBookingsBody');
    if (bookingBody) {
      if (!bookings.length) {
        bookingBody.innerHTML = '<tr><td colspan="5">No booking data yet.</td></tr>';
      } else {
        bookingBody.innerHTML = bookings.map(b => {
          const conflictBadge = (b.conflictCount && b.conflictCount > 0)
            ? `<span class="tag warn" title="Conflicts with ${b.conflictCount} other booking(s)"><i class="fa-solid fa-triangle-exclamation"></i>CONFLICT × ${b.conflictCount}</span>`
            : '';
          return `
          <tr>
            <td><strong>${snEscape(b.name)}</strong><br /><span style="color:var(--text-mute);">${snEscape(b.phone)}</span><br /><span style="color:var(--text-mute);font-size:.8rem;">${snEscape(b.email)}</span></td>
            <td>${snFormatDateTime(b.date, b.time)}</td>
            <td>${snEscape(b.console)}<br /><span style="color:var(--text-mute);">${snEscape(b.hours)} · ${snEscape(b.players)} player(s)</span></td>
            <td>${snStatusTag(b.status)} ${conflictBadge}</td>
            <td>
              <div class="mini-action-row">
                <button type="button" class="mini-btn" data-booking-action="Confirmed" data-booking-id="${snEscape(b.id)}" data-testid="confirm-booking-${snEscape(b.id)}">Confirm</button>
                <button type="button" class="mini-btn" data-booking-action="Pending" data-booking-id="${snEscape(b.id)}" data-testid="pending-booking-${snEscape(b.id)}">Pending</button>
                <button type="button" class="mini-btn" data-booking-action="Cancelled" data-booking-id="${snEscape(b.id)}" data-testid="cancel-booking-${snEscape(b.id)}">Cancel</button>
              </div>
            </td>
          </tr>
        `;}).join('');
      }
    }

    const usersBody = document.getElementById('adminUsersBody');
    if (usersBody) {
      if (!accounts.length) {
        usersBody.innerHTML = '<tr><td colspan="5">No account data yet.</td></tr>';
      } else {
        usersBody.innerHTML = accounts.map(acc => `
          <tr>
            <td><strong>${snEscape(acc.name)}</strong><br /><span style="color:var(--text-mute);">${snEscape(acc.gamerTag || acc.staffId || '-')}</span></td>
            <td><span class="tag ${acc.role === 'admin' ? 'pink' : 'lime'}">${snEscape(acc.role.toUpperCase())}</span></td>
            <td>${snEscape(acc.email)}</td>
            <td>${snEscape(acc.phone)}</td>
            <td>${acc.role === 'admin' ? snEscape(acc.department || 'Staff') : snEscape(acc.tier || 'Bronze')}</td>
          </tr>
        `).join('');
      }
    }

    const tournamentsBody = document.getElementById('adminTournamentsBody');
    if (tournamentsBody) {
      if (!tournaments.length) {
        tournamentsBody.innerHTML = '<tr><td colspan="5">No tournament registrations yet.</td></tr>';
      } else {
        tournamentsBody.innerHTML = tournaments.map(t => `
          <tr>
            <td><strong>${snEscape(t.name)}</strong></td>
            <td>${snEscape(t.tournament)}</td>
            <td>${snEscape(t.phone)}</td>
            <td>${snEscape(t.psn || '—')}</td>
            <td>${snEscape(new Date(t.createdAt).toLocaleDateString('en-MY'))}</td>
          </tr>
        `).join('');
      }
    }

    const messagesList = document.getElementById('adminMessagesList');
    if (messagesList) {
      if (!messages.length) {
        messagesList.innerHTML = '<div class="announcement-item"><strong>No contact messages yet</strong><p>Messages submitted via the public Contact page will appear here.</p></div>';
      } else {
        messagesList.innerHTML = messages.map(m => `
          <div class="announcement-item">
            <strong>${snEscape(m.firstName)} ${snEscape(m.lastName)} — ${snEscape(m.subject)}</strong>
            <p style="margin:8px 0;">${snEscape(m.message)}</p>
            <span><i class="fa-solid fa-envelope"></i> ${snEscape(m.email)} · <i class="fa-solid fa-phone"></i> ${snEscape(m.phone || '—')} · ${snEscape(new Date(m.createdAt).toLocaleString('en-MY'))}</span>
          </div>
        `).join('');
      }
    }

    const eventList = document.getElementById('adminEventList');
    if (eventList) {
      if (!events.length) {
        eventList.innerHTML = '<div class="announcement-item"><strong>No event enquiries yet</strong><p>Birthday / event package enquiries will appear here.</p></div>';
      } else {
        eventList.innerHTML = events.map(ev => `
          <div class="announcement-item">
            <strong>${snEscape(ev.name)} — ${snEscape(ev.package)}</strong>
            <p style="margin:8px 0;">Guests: ${snEscape(ev.guests || '—')} · Date: ${snEscape(ev.date || '—')}</p>
            <p style="margin:8px 0;">${snEscape(ev.notes || '')}</p>
            <span><i class="fa-solid fa-envelope"></i> ${snEscape(ev.email)} · <i class="fa-solid fa-phone"></i> ${snEscape(ev.phone || '—')}</span>
          </div>
        `).join('');
      }
    }

    snRenderAnnouncements(announcements);
    snBookingCalendar.refresh();
  };

  const snRenderAuthState = async () => {
    const auth = document.getElementById('authGateway');
    const userDash = document.getElementById('userDashboard');
    const adminDash = document.getElementById('adminDashboard');
    if (!auth || !userDash || !adminDash) return;

    const current = await snGetCurrentAccount();
    auth.classList.toggle('is-hidden', !!current);
    userDash.classList.add('is-hidden');
    adminDash.classList.add('is-hidden');

    if (!current) return;

    if (current.role === 'admin') {
      adminDash.classList.remove('is-hidden');
      snBookingCalendar.init();
      await snRenderAdminDashboard(current);
    } else {
      userDash.classList.remove('is-hidden');
      await snRenderUserDashboard(current);
    }

    if (window.AOS) setTimeout(() => AOS.refresh(), 80);
  };

  const snSetupDashboardAuth = () => {
    if (!document.getElementById('authGateway')) return;

    document.querySelectorAll('[data-auth-target]').forEach(btn => {
      btn.addEventListener('click', () => snSwitchAuthPanel(btn.dataset.authTarget));
    });

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const data = Object.fromEntries(new FormData(loginForm));
          const result = await snApi('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          snSetToken(result.token);
          loginForm.reset();
          snSetMessage('Login successful.', 'show');
          await snRenderAuthState();
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      });
    }

    const userSignupForm = document.getElementById('userSignupForm');
    if (userSignupForm) {
      userSignupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const data = Object.fromEntries(new FormData(userSignupForm));
          data.role = 'user';
          const result = await snApi('/api/auth/signup', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          snSetToken(result.token);
          userSignupForm.reset();
          await snRenderAuthState();
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      });
    }

    const settingsForm = document.getElementById('userSettingsForm');
    if (settingsForm) {
      settingsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('settingsMsg');
        try {
          const data = Object.fromEntries(new FormData(settingsForm));
          await snApi('/api/users/me', {
            method: 'PUT',
            body: JSON.stringify(data)
          });
          if (msg) { msg.textContent = '✓ Account details saved to backend.'; msg.classList.add('show'); }
          await snRenderAuthState();
        } catch (err) {
          if (msg) { msg.textContent = err.message; msg.classList.add('show'); }
        }
      });
    }

    const announcementForm = document.getElementById('announcementForm');
    if (announcementForm) {
      announcementForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('announcementMsg');
        try {
          const data = Object.fromEntries(new FormData(announcementForm));
          await snApi('/api/announcements', {
            method: 'POST',
            body: JSON.stringify(data)
          });
          announcementForm.reset();
          if (msg) { msg.textContent = '✓ Announcement saved to backend.'; msg.classList.add('show'); }
          const current = await snGetCurrentAccount();
          if (current && current.role === 'admin') await snRenderAdminDashboard(current);
        } catch (err) {
          if (msg) { msg.textContent = err.message; msg.classList.add('show'); }
        }
      });
    }

    document.addEventListener('click', async (e) => {
      const logout = e.target.closest('.sn-logout');
      if (logout) {
        try { await snApi('/api/auth/logout', { method: 'POST' }); } catch {}
        snClearToken();
        await snRenderAuthState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      const actionBtn = e.target.closest('[data-booking-action]');
      if (actionBtn) {
        try {
          await snApi(`/api/bookings/${encodeURIComponent(actionBtn.dataset.bookingId)}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: actionBtn.dataset.bookingAction })
          });
          const current = await snGetCurrentAccount();
          if (current && current.role === 'admin') await snRenderAdminDashboard(current);
        } catch (err) {
          snSetMessage(err.message, 'error');
        }
      }
    });

    snRenderAuthState();
  };

  const snSetupBookingAutofill = async () => {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const current = await snGetCurrentAccount();
    const notice = document.getElementById('bookingAccountNotice');

    const fillUserDetails = () => {
      if (current && current.role === 'user') {
        if (form.elements['name']) form.elements['name'].value = current.name || '';
        if (form.elements['phone']) form.elements['phone'].value = current.phone || '';
        if (form.elements['email']) form.elements['email'].value = current.email || '';
        if (form.elements['tier']) form.elements['tier'].value = current.tier || 'Bronze (free)';
        if (notice) {
          notice.classList.remove('is-hidden');
          notice.innerHTML = `<strong>Logged in as ${snEscape(current.name)}.</strong><br />Your name, phone, email and membership tier have been auto-filled from your backend account.`;
        }
      } else if (current && current.role === 'admin') {
        if (notice) {
          notice.classList.remove('is-hidden');
          notice.innerHTML = '<strong>Admin account detected.</strong><br />Customer details are not auto-filled for admin accounts.';
        }
      }
    };

    fillUserDetails();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const conflictBox = document.getElementById('bookingConflictNotice');
      if (conflictBox) { conflictBox.classList.add('is-hidden'); conflictBox.innerHTML = ''; }
      try {
        const data = Object.fromEntries(new FormData(form));
        const res = await snApi('/api/bookings', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        if (res && res.conflict && conflictBox) {
          const list = (res.conflictWith || []).map(c =>
            `<li>${snEscape(c.time)} · ${snEscape(c.hours)} (${snEscape(c.status)})</li>`
          ).join('');
          conflictBox.classList.remove('is-hidden');
          conflictBox.innerHTML = `
            <strong><i class="fa-solid fa-triangle-exclamation"></i> Time-slot conflict detected</strong>
            ${snEscape(res.warning || '')}
            ${list ? `<ul style="margin:8px 0 0 18px;">${list}</ul>` : ''}
          `;
        }
        if (msg) {
          msg.textContent = res && res.conflict
            ? '✓ BOOKING SAVED AS PENDING. Admin will confirm a final time slot.'
            : '✓ BOOKING SAVED TO BACKEND. Admin can now view and confirm it from the dashboard.';
          msg.classList.add('show');
        }
        form.reset();
        fillUserDetails();
      } catch (err) {
        if (msg) {
          msg.textContent = err.message;
          msg.classList.add('show');
        }
      }
    });
  };

  /* ============== ADMIN CONFLICT PANEL ============== */
  const snRenderConflictPanel = async () => {
    const wrap = document.getElementById('adminConflictPanel');
    if (!wrap) return;
    let groups = [];
    try {
      const data = await snApi('/api/bookings/conflicts');
      groups = data.groups || [];
    } catch { groups = []; }

    if (!groups.length) {
      wrap.classList.add('is-hidden');
      wrap.innerHTML = '';
      return;
    }
    wrap.classList.remove('is-hidden');
    wrap.innerHTML = `
      <div class="conflict-panel-head">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <h4>${groups.length} booking conflict${groups.length > 1 ? 's' : ''} detected · ${groups.reduce((s, g) => s + g.bookings.length, 0)} overlapping booking(s)</h4>
      </div>
      ${groups.map(g => `
        <div class="conflict-group" data-testid="conflict-group-${snEscape(g.date)}">
          <div class="conflict-group-head"><i class="fa-solid fa-calendar-xmark"></i> ${snEscape(g.date)} · ${snEscape(g.console)}</div>
          ${g.bookings.map(b => `
            <div class="conflict-row">
              <span><strong>${snEscape(b.time)}</strong> · ${snEscape(b.hours)} · <strong>${snEscape(b.name)}</strong> <span>(${snEscape(b.phone)})</span></span>
              ${snStatusTag(b.status)}
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;
  };

  /* ============== BOOKING CALENDAR (Admin) ============== */
  const snBookingCalendar = (() => {
    let viewDate = new Date(); // first day of currently viewed month
    let selectedDate = null;
    let cachedBookings = [];

    const monthLabel = (d) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const ymKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const ymdKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const fetchMonth = async () => {
      try {
        const data = await snApi(`/api/bookings/calendar?month=${ymKey(viewDate)}`);
        cachedBookings = data.bookings || [];
      } catch (err) {
        cachedBookings = [];
        snSetMessage(err.message, 'error');
      }
    };

    const groupByDate = () => {
      const map = {};
      cachedBookings.forEach(b => {
        if (!map[b.date]) map[b.date] = [];
        map[b.date].push(b);
      });
      return map;
    };

    const renderDayDetail = (dateStr, items) => {
      const wrap = document.getElementById('calDayDetail');
      if (!wrap) return;
      if (!items || !items.length) {
        wrap.classList.add('is-hidden');
        wrap.innerHTML = '';
        return;
      }
      wrap.classList.remove('is-hidden');
      const sorted = [...items].sort((a, b) => String(a.time).localeCompare(String(b.time)));
      const dateDisplay = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-MY', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      wrap.innerHTML = `
        <h4><i class="fa-solid fa-calendar-day"></i> ${snEscape(dateDisplay)} · ${items.length} booking(s)</h4>
        ${sorted.map(b => {
          const isConflict = (b.conflictCount && b.conflictCount > 0);
          return `
          <div class="cal-slot ${isConflict ? 'is-conflict' : ''}">
            <div class="cal-slot-time">${snEscape(b.time)}</div>
            <div class="cal-slot-info">
              <strong>${snEscape(b.name)}</strong> · ${snEscape(b.phone)}<br />
              <span>${snEscape(b.console)} · ${snEscape(b.hours)} · ${snEscape(b.players)} player(s)</span>
              ${b.notes ? `<span style="color:var(--cyan);">Note: ${snEscape(b.notes)}</span>` : ''}
              ${isConflict ? `<span style="color:#fca5a5;"><i class="fa-solid fa-triangle-exclamation"></i> Overlaps with ${b.conflictCount} other booking(s) on this console.</span>` : ''}
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
              ${snStatusTag(b.status)}${isConflict ? ' <span class="tag warn"><i class="fa-solid fa-triangle-exclamation"></i>CONFLICT</span>' : ''}
              <div class="mini-action-row">
                <button type="button" class="mini-btn" data-booking-action="Confirmed" data-booking-id="${snEscape(b.id)}">Confirm</button>
                <button type="button" class="mini-btn" data-booking-action="Pending" data-booking-id="${snEscape(b.id)}">Pending</button>
                <button type="button" class="mini-btn" data-booking-action="Cancelled" data-booking-id="${snEscape(b.id)}">Cancel</button>
              </div>
            </div>
          </div>
        `;}).join('')}
      `;
    };

    const renderGrid = () => {
      const grid = document.getElementById('calGrid');
      const label = document.getElementById('calLabel');
      if (!grid || !label) return;

      label.textContent = monthLabel(viewDate);

      // Keep the 7 weekday header cells, rebuild day cells
      grid.querySelectorAll('.cal-cell').forEach(el => el.remove());

      const year = viewDate.getFullYear();
      const month = viewDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const startWeekday = firstDay.getDay(); // 0 = Sun
      const daysInMonth = lastDay.getDate();
      const today = new Date();
      const todayYmd = ymdKey(today);
      const grouped = groupByDate();

      // Leading empty cells
      for (let i = 0; i < startWeekday; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-cell is-empty';
        grid.appendChild(empty);
      }
      // Day cells
      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(year, month, day);
        const ymd = ymdKey(cellDate);
        const items = grouped[ymd] || [];
        const confirmed = items.filter(b => b.status === 'Confirmed').length;
        const pending = items.filter(b => b.status === 'Pending').length;
        const cancelled = items.filter(b => b.status === 'Cancelled').length;
        const hasConflict = items.some(b => b.conflictCount && b.conflictCount > 0);

        const cell = document.createElement('div');
        cell.className = 'cal-cell';
        if (ymd === todayYmd) cell.classList.add('is-today');
        if (ymd === selectedDate) cell.classList.add('is-selected');
        if (hasConflict) cell.classList.add('has-conflict');
        cell.dataset.date = ymd;
        cell.setAttribute('data-testid', `calendar-cell-${ymd}`);
        cell.innerHTML = `
          ${hasConflict ? '<i class="fa-solid fa-triangle-exclamation cal-conflict-mark" title="Conflict on this day"></i>' : ''}
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <span class="cal-day-num">${day}</span>
            <span class="cal-count">${items.length ? items.length + ' booking' + (items.length > 1 ? 's' : '') : ''}</span>
          </div>
          <div class="cal-bars">
            <span class="cal-bar ${confirmed ? 'has-confirmed' : ''}" title="${confirmed} confirmed"></span>
            <span class="cal-bar ${pending ? 'has-pending' : ''}" title="${pending} pending"></span>
            <span class="cal-bar ${cancelled ? 'has-cancelled' : ''}" title="${cancelled} cancelled"></span>
          </div>
        `;
        cell.addEventListener('click', () => {
          selectedDate = ymd;
          document.querySelectorAll('.cal-cell.is-selected').forEach(el => el.classList.remove('is-selected'));
          cell.classList.add('is-selected');
          renderDayDetail(ymd, grouped[ymd] || []);
        });
        grid.appendChild(cell);
      }

      // Auto-render detail for currently selected date if it's in this month
      if (selectedDate && selectedDate.startsWith(ymKey(viewDate))) {
        renderDayDetail(selectedDate, grouped[selectedDate] || []);
      } else {
        const detail = document.getElementById('calDayDetail');
        if (detail) { detail.classList.add('is-hidden'); detail.innerHTML = ''; }
      }
    };

    const refresh = async () => {
      await fetchMonth();
      renderGrid();
    };

    const init = () => {
      const prev = document.getElementById('calPrev');
      const next = document.getElementById('calNext');
      const today = document.getElementById('calToday');
      if (!prev || !next) return;
      prev.addEventListener('click', () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1); refresh(); });
      next.addEventListener('click', () => { viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1); refresh(); });
      today.addEventListener('click', () => {
        viewDate = new Date();
        selectedDate = ymdKey(viewDate);
        refresh();
      });
    };

    return { init, refresh };
  })();

  /* ============== CONTACT FORM ============== */
  const snSetupContactForm = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      try {
        const data = Object.fromEntries(new FormData(form));
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || 'Failed to send. Please try again.');
        form.reset();
        if (msg) {
          const emailNote = json.email && json.email.sent
            ? ' Email sent to syzoranexus06@gmail.com.'
            : ' Saved to admin dashboard (email integration not configured).';
          msg.textContent = '✓ TRANSMISSION RECEIVED.' + emailNote;
          msg.classList.add('show');
        }
      } catch (err) {
        if (msg) { msg.textContent = '⚠ ' + err.message; msg.classList.add('show'); }
      }
    });
  };

  /* ============== TOURNAMENT FORM ============== */
  const snSetupTournamentForm = () => {
    const form = document.getElementById('tournamentForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      try {
        const data = Object.fromEntries(new FormData(form));
        await snApi('/api/tournaments/register', {
          method: 'POST',
          body: JSON.stringify(data)
        });
        form.reset();
        if (msg) { msg.textContent = '✓ REGISTRATION SAVED. Admin will confirm your bracket position by email + SMS.'; msg.classList.add('show'); }
      } catch (err) {
        if (msg) { msg.textContent = '⚠ ' + err.message; msg.classList.add('show'); }
      }
    });
  };

  snSetupDashboardAuth();
  snSetupBookingAutofill();
  snSetupContactForm();
  snSetupTournamentForm();

})();
