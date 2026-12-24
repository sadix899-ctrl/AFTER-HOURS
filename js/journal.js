import { unlockedChapters } from './chapters.js';
import { getUnlockedGallery, getLocalContentFor } from './media.js';
import { moodTier } from './stats.js';
import { CHAR_META, el } from './util.js';

export function renderJournal(state) {
  const wrap = el('div', { class: 'list-stack', style: 'gap:18px;' });

  // Relationships
  const relSection = el('div', {});
  relSection.appendChild(el('div', { class: 'label-mono', style: 'margin-bottom:8px;', text: 'Relationships' }));
  const relGrid = el('div', { class: 'grid-2' });
  for (const cid of ['boss', 'rival', 'hr']) {
    const ch = CHAR_META[cid];
    const st = state.chars[cid];
    relGrid.appendChild(
      el('div', { class: 'card', style: 'background-color:var(--surface-2);' }, [
        el('strong', { style: `color:${ch.color};display:block;margin-bottom:4px;`, text: ch.name }),
        el('div', { class: 'chip', text: `${moodTier(st.aff)} · Aff ${st.aff} · Trust ${st.trust}` }),
        el('div', { class: 'label-mono', style: 'margin-top:6px;', text: `Side Arc: Stage ${state.side[cid]}/3` })
      ])
    );
  }
  relSection.appendChild(relGrid);
  wrap.appendChild(relSection);

  // Chapters
  const chapSection = el('div', {});
  chapSection.appendChild(el('div', { class: 'label-mono', style: 'margin-bottom:8px;', text: 'Story Chapters Unlocked' }));
  const chapList = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' });
  for (const ch of unlockedChapters(state)) {
    chapList.appendChild(el('span', { class: 'chip chip-amber', text: ch.title }));
  }
  chapSection.appendChild(chapList);
  wrap.appendChild(chapSection);

  // Story Gallery
  const galSection = el('div', {});
  galSection.appendChild(el('div', { class: 'label-mono', style: 'margin-bottom:8px;', text: 'Unlocked Bond Moments' }));
  const gal = getUnlockedGallery(state);
  if (gal.length === 0) {
    galSection.appendChild(el('p', { style: 'margin:0;color:var(--dim);font-size:13px;', text: 'Reach Stage 3 consent bonds to unlock gallery moments.' }));
  } else {
    const gGrid = el('div', { class: 'grid-2' });
    for (const entry of gal) {
      gGrid.appendChild(
        el('div', { class: 'card', style: 'background-color:var(--surface-2);' }, [
          el('strong', { style: 'display:block;margin-bottom:4px;', text: entry.title }),
          el('p', { style: 'margin:0;color:var(--dim);font-size:13px;', text: entry.caption })
        ])
      );
    }
    galSection.appendChild(gGrid);
  }
  wrap.appendChild(galSection);

  // Local Content Folder Browser (by character & type)
  if (state?.settings?.localMedia) {
    const contentSection = el('div', {});
    contentSection.appendChild(el('div', { class: 'label-mono', style: 'margin-bottom:8px;', text: 'Character Content Folders' }));

    let activeChar = 'boss';
    let activeType = 'chat';
    const tabsRow = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;' });
    const grid = el('div', { class: 'gallery-grid' });

    function redrawContent() {
      tabsRow.replaceChildren();
      grid.replaceChildren();

      for (const cid of ['boss', 'rival', 'hr']) {
        tabsRow.appendChild(
          el('button', {
            class: `btn ${activeChar === cid ? 'btn-primary' : 'btn-ghost'}`,
            type: 'button',
            text: CHAR_META[cid].name,
            onClick: () => { activeChar = cid; redrawContent(); }
          })
        );
      }

      for (const kind of ['chat', 'sex']) {
        const bondFlag = `${activeChar}Bond`;
        const locked = kind === 'sex' && !state.flags?.[bondFlag];
        tabsRow.appendChild(
          el('button', {
            class: `btn ${activeType === kind ? 'btn-primary' : 'btn-ghost'}`,
            type: 'button',
            disabled: locked ? 'disabled' : null,
            text: locked ? `🔒 ${kind}` : kind.toUpperCase(),
            onClick: () => { activeType = kind; redrawContent(); }
          })
        );
      }

      const items = getLocalContentFor(activeChar, activeType).slice(0, 24);
      if (items.length === 0) {
        grid.appendChild(el('p', { style: 'margin:0;color:var(--dim);font-size:13px;', text: 'No media items in this folder.' }));
        return;
      }

      for (const item of items) {
        if (item.type === 'video') {
          const vid = el('video', {
            class: 'gallery-thumb',
            src: item.file,
            controls: 'controls',
            preload: 'metadata'
          });
          grid.appendChild(vid);
        } else {
          const img = el('img', {
            class: 'gallery-thumb',
            src: item.file,
            alt: item.name,
            loading: 'lazy'
          });
          img.addEventListener('error', () => {
            img.replaceWith(el('div', {
              class: 'gallery-thumb',
              style: 'display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--mute);padding:6px;text-align:center;',
              text: 'Preview unsupported (.heic)'
            }));
          });
          grid.appendChild(img);
        }
      }
    }

    redrawContent();
    contentSection.appendChild(tabsRow);
    contentSection.appendChild(grid);
    wrap.appendChild(contentSection);
  }

  return wrap;
}
