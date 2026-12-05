#!/usr/bin/env python3
"""Local-only native acceptance. No deployment, credentials, or real personal records."""
import argparse
import hashlib
import json
import tempfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--file', type=Path, help='Locally generated portable HTML')
    mode.add_argument('--url', help='Trusted local HTTPS /China/ review server')
    parser.add_argument('--engine', choices=['chromium', 'firefox', 'webkit'], default='chromium')
    parser.add_argument('--executable', help='Optional locally installed browser executable')
    parser.add_argument('--keyboard-mode', choices=['tab', 'option-tab'], default='tab', help='Explicit browser traversal mode; never silently substitute one for the other')
    parser.add_argument('--output', type=Path, default=Path('native-results.json'))
    args = parser.parse_args()
    if args.file:
        path = args.file.resolve(strict=True)
        if path.suffix.lower() != '.html':
            parser.error('--file requires an HTML file')
        target = path.as_uri()
        fingerprint = hashlib.sha256(path.read_bytes()).hexdigest()
    else:
        u = urlsplit(args.url)
        if (u.scheme != 'https' or u.hostname not in ('localhost', '127.0.0.1', '::1')
                or u.path not in ('/China/', '/China/index.html') or u.query or u.fragment
                or u.username or u.password):
            parser.error('Only a trusted local HTTPS /China/ origin is allowed')
        target, fingerprint = args.url, None
    result = {'engine': args.engine, 'targetMode': 'portable' if args.file else 'local-https',
              'sha256': fingerprint, 'keyboardMode': args.keyboard_mode, 'checks': [], 'limitations':
              'Synthetic administrative records only. No physical-device, screen-reader, contrast, full source or final acceptance claim.'}
    checks = result['checks']
    requests, errors = [], []
    marker = 'M09 native synthetic receipt'

    def check(name, fn):
        try:
            fn()
            checks.append({'name': name, 'status': 'PASS'})
        except Exception as exc:
            status = 'BLOCKED' if 'ERR_BLOCKED_BY_ADMINISTRATOR' in str(exc) else 'FAIL'
            checks.append({'name': name, 'status': status, 'detail': str(exc)[:500]})
            return False
        return True

    def boot(page):
        page.goto(target, wait_until='load', timeout=20000)
        expect(page.locator('#app-status')).to_contain_text('1.0.0-rc.10', timeout=20000)
        skip = page.locator('#splash-skip')
        if skip.is_visible():
            expect(skip).to_be_focused()
            page.keyboard.press('Enter')
        expect(page.locator('#app-shell')).not_to_have_attribute('inert', '', timeout=10000)

    def nav(page, name):
        page.locator(f'[data-action="nav:{name}"]:visible').first.click()
        expect(page.locator(f'[data-action="nav:{name}"]:visible').first).to_have_attribute('aria-current', 'page')

    def keyboard_nav(page):
        nav(page, 'dashboard')
        page.locator('#main').focus()
        trace = []
        for _ in range(160):
            page.keyboard.press('Alt+Tab' if args.keyboard_mode == 'option-tab' else 'Tab')
            focus = page.evaluate("""() => {const e=document.activeElement;return {tag:e?.tagName,id:e?.id||null,action:e?.dataset?.action||null,tabIndex:e?.tabIndex??null};}""")
            if len(trace) < 160:
                trace.append(focus)
            result['keyboardFocusTrace'] = trace
            if focus['action'] == 'nav:planner':
                page.keyboard.press('Enter')
                expect(page.locator('#appointment-form')).to_be_visible()
                expect(page.locator('#main')).to_be_focused()
                return
        raise AssertionError('Planner not reachable by '+args.keyboard_mode+' traversal; check Safari keyboard navigation preferences')

    def group_navigation(page):
        # Deliberate focus entry for separate group test; not a substitute for Tab.
        nav(page, 'dashboard')
        group = page.locator('#nav')
        group.focus()
        page.keyboard.press('Home')
        expect(group.locator('button').first).to_be_focused()
        page.keyboard.press('End')
        expect(group.locator('button').last).to_be_focused()
        page.keyboard.press('ArrowDown')
        expect(group.locator('button').first).to_be_focused()
        page.keyboard.press('Enter')
        expect(page.locator('#main')).to_be_focused()

    def save_note(page):
        nav(page, 'knowledge')
        page.locator('#note-title').fill(marker)
        page.locator('#note-summary').fill('Synthetic local test only')
        page.locator('[data-action="note-save:draft"]').click()
        expect(page.locator('#main')).to_contain_text(marker)
        expect(page.locator('#app-status')).to_contain_text('IndexedDB')

    def layouts(page):
        for width, height in [(360, 800), (768, 1024), (1440, 900)]:
            page.set_viewport_size({'width': width, 'height': height})
            for lang, direction in [('ar', 'rtl'), ('en', 'ltr')]:
                page.locator('#settings').click()
                page.locator('#pref-language').select_option(lang)
                expect(page.locator('html')).to_have_attribute('dir', direction)
                for view in ['dashboard', 'directory', 'library', 'explorer', 'planner', 'knowledge']:
                    nav(page, view)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (width, lang, view)
                    assert page.evaluate('Array.from(document.querySelectorAll("#main button:not([disabled])")).filter(e=>e.getClientRects().length).every(e=>e.getBoundingClientRect().height>=44-0.5)'), (width, lang, view, 'touch height')

    with tempfile.TemporaryDirectory(prefix='m09-native-') as profile, sync_playwright() as pw:
        browser_type = getattr(pw, args.engine)
        def launch():
            kwargs = {'headless': True, 'viewport': {'width': 1440, 'height': 900}}
            if args.executable:
                kwargs['executable_path'] = args.executable
            context = browser_type.launch_persistent_context(profile, **kwargs)
            context.on('request', lambda req: requests.append(req.url))
            page = context.pages[0]
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.on('dialog', lambda dialog: dialog.dismiss() if dialog.type == 'beforeunload' else dialog.accept())
            return context, page
        context = None
        try:
            context, page = launch()
            if not check('Native startup and opening-screen keyboard skip', lambda: boot(page)):
                raise RuntimeError('Startup prerequisite failed')
            check('Keyboard-only navigation to planner and focus restoration', lambda: keyboard_nav(page))
            check('Navigation group Home/End/arrow keys and activation', lambda: group_navigation(page))
            note_saved = check('Native IndexedDB note save', lambda: save_note(page))
            check('Responsive widths, touch target heights and RTL/LTR', lambda: layouts(page))
            if args.url:
                check('Hosted service worker controls page', lambda: page.wait_for_function('!!navigator.serviceWorker.controller', timeout=20000))
            context.close()
            context = None
            context, page = launch()
            context.set_offline(True)
            offline_started = check('Offline cold reopen', lambda: boot(page))
            def verify_note():
                nav(page, 'knowledge')
                expect(page.locator('#main')).to_contain_text(marker)
                expect(page.locator('#app-status')).to_contain_text('IndexedDB')
            if note_saved and offline_started:
                check('IndexedDB persists saved note across browser restart offline', verify_note)
            else:
                checks.append({'name': 'IndexedDB persists saved note across browser restart offline', 'status': 'BLOCKED', 'detail': 'Save or offline startup prerequisite failed'})
            def verify_network():
                allowed = urlsplit(target)
                for request in requests:
                    u = urlsplit(request)
                    if u.scheme in ('http', 'https'):
                        assert (u.scheme, u.netloc) == (allowed.scheme, allowed.netloc), 'Unexpected external request'
                assert not errors, errors[:3]
            check('No observed external HTTP requests or page exceptions', verify_network)
        except Exception as exc:
            if not checks or checks[-1]['status'] == 'PASS':
                checks.append({'name': 'Browser setup', 'status': 'BLOCKED', 'detail': str(exc)[:500]})
            result['incomplete'] = True
        finally:
            if context:
                try:
                    context.close()
                except Exception as exc:
                    checks.append({'name': 'Browser cleanup', 'status': 'FAIL', 'detail': str(exc)[:500]})
    if any(c['status'] != 'PASS' for c in checks):
        result['incomplete'] = True
    args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 1 if result.get('incomplete') or any(c['status'] != 'PASS' for c in checks) else 0


if __name__ == '__main__':
    raise SystemExit(main())
