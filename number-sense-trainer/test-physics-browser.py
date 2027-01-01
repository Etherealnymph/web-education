"""Local Chrome integration tests for the built offline page. Run node build.js first."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
URL = (ROOT / 'index.html').as_uri()
RELEASE = json.loads((ROOT / 'version.json').read_text(encoding='utf-8'))
MANIFEST = RELEASE['page'] + 'version.json'


def start(browser, errors, **kwargs):
    p = browser.new_page(reduced_motion='reduce', **kwargs)
    p.set_default_timeout(9000)
    p.on('pageerror', lambda e: errors.append(e.stack))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'svg' in m.text.lower() else None)
    p.on('dialog', lambda d: d.accept())
    return p


def score(p, value, expected):
    p.fill('#phyInput', value)
    p.press('#phyInput', 'Enter')
    assert p.text_content('.phy-points strong') == str(expected), (value, p.inner_text('.phy-result'))


def play_intro(p):
    p.goto(URL)
    assert p.locator('body').get_attribute('data-mode') == 'classic'
    p.click('.mode-btn[data-mode=physics]')
    assert '鸡蛋' in p.inner_text('#qTarget')
    for value in ('0', '-1', '1e900', '1m', '1+1', ''):
        p.fill('#phyInput', value)
        p.click('#phySubmit')
        assert p.get_attribute('#phyInput', 'aria-invalid') == 'true'
        assert p.evaluate('NSApp.profile.rounds') == 0
    p.fill('#phyInput', '0.06 kg')
    assert p.input_value('#phyUnit') == 'kg'
    assert '60 g' in p.inner_text('#phyReadout')
    p.click('#phyUp')
    p.click('#phyDown')
    assert p.input_value('#phyInput') == '0.06'
    p.click('.phy-hint')
    p.click('#pauseBtn')
    assert not p.evaluate('NSApp.running')
    p.click('#resumeBtn')
    p.click('.mode-btn[data-mode=cards]')
    p.click('.mode-btn[data-mode=physics]')
    assert p.input_value('#phyInput') == '0.06'
    assert p.is_visible('#phyClue')
    p.click('#phySubmit')
    assert p.inner_text('#hudScore') == '100'
    assert p.is_hidden('.phy-graph')
    p.locator('.phy-factors button[value="4"]').click()
    assert '232 g' in p.inner_text('.phy-lab output')
    assert p.locator('.phy-graph tbody tr').count() == 4
    assert '4 枚' in p.inner_text('.phy-graph .selected')
    p.click('.phy-ask')
    assert p.locator('.phy-options button').count() == 3
    factor = 4 if '4 倍' in p.inner_text('.phy-follow b') else 2
    p.locator('.phy-options').get_by_text(str(58*factor)+' g',exact=True).click()
    assert '猜对了' in p.inner_text('.phy-lab')
    assert p.evaluate('NSApp.profile.physics.egg.predicted')
    assert p.inner_text('#hudScore') == '100'
    p.locator('.phy-factors button[value="4"]').click()
    p.click('.mode-btn[data-mode=estimate]')
    p.click('.mode-btn[data-mode=physics]')
    assert '232 g' in p.inner_text('.phy-lab output')
    p.click('.phy-next')
    assert '6' in p.get_attribute('.phy-zoom','aria-label')
    p.click('.phy-zoom')
    assert p.is_visible('#zoomArt svg') and not p.evaluate('NSApp.running')
    p.keyboard.press('Escape')
    p.wait_for_function('NSApp.running')
    for ans in ['10.2 m','2.02','2058 m','562 μT','19 Wh']:
        score(p, ans, 100)
        p.click('.phy-next')
    score(p, '5e5', 13)
    assert p.inner_text('#mistakesCount') == '1'
    assert '1000 倍' in p.inner_text('.phy-lead')
    assert '12.5%' in p.get_attribute('.phy-pin','style')
    p.click('.phy-next')
    score(p, '617600 m/s', 100)
    p.click('.phy-next')
    assert '713 / 800' in p.inner_text('#qTarget')
    assert p.locator('.phy-summary details').count() == 8
    p.locator('.phy-summary summary').nth(6).click()
    assert '膜' in p.locator('.phy-summary details').nth(6).inner_text()
    p.locator('.phy-summary').get_by_text('记入排行榜', exact=True).click()
    assert '713' in p.inner_text('#rankList')
    p.click('.phy-review')
    assert '电解电容' in p.inner_text('#qTarget')
    p.select_option('#phyUnit','MV/m')
    score(p, '500', 100)
    assert p.inner_text('#mistakesCount') == '0'
    p.click('.phy-next')
    p.click('.mode-btn[data-mode=physics]')
    assert p.locator('.phy-summary').get_by_text('记入排行榜', exact=True).is_disabled()
    assert p.locator('.phy-review').count() == 0
    assert p.evaluate("NSApp.profile.physics.oxide.hit && NSApp.profile.physics.oxide.plays===2")
    assert p.inner_text('#hudTotal') == '813'
    print('OK intro, typed units, errors, hints, mode switches, pause, score, replay and rank')


def atlas_and_save(p):
    p.click('.phy-summary .phy-tools .plain')
    p.fill('#atlasSearch','太阳逃逸速度')
    assert p.locator('.atlas-entry').count() == 1
    p.locator('.atlas-entry').click()
    assert '太阳' in p.inner_text('#qTarget')
    p.select_option('.phy-route','today')
    title = p.inner_text('#qTarget')
    p.click('.phy-reveal')
    assert p.inner_text('#hudScore') == '0'
    assert p.inner_text('#mistakesCount') == '1'
    p.click('.phy-next')
    p.click('[data-tab=log]')
    p.locator('.phy-log summary').first.click()
    assert p.locator('.phy-log[open] p').count() == 2
    with p.expect_download() as downloaded:
        p.click('#exportBtn')
    data = json.loads(downloaded.value.path().read_text(encoding='utf-8'))
    assert data['profile']['mistakes'][0]['kind'] == 'physics'
    assert 'answer' not in data['profile']['mistakes'][0]
    p.click('#clearDataBtn')
    assert p.evaluate('!Object.keys(NSApp.profile.physics).length')
    p.set_input_files('#importFile', downloaded.value.path())
    p.wait_for_function("NSApp.profile.physics.egg?.best===100")
    assert p.evaluate('NSApp.profile') == data['profile']
    p.click('#mistakeBtn')
    assert p.inner_text('#qTarget') == title
    p.click('.mode-btn[data-mode=physics]')
    p.select_option('.phy-route','today')
    assert p.inner_text('#qTarget') == title
    p.reload()
    assert p.evaluate('NSApp.profile.physics.egg.best') == 100
    print('OK atlas search, daily repeat, reveal, export, clear, import and reload')


def check_updates(p):
    p.goto(URL+'#physics')
    p.fill('#phyInput','42')
    p.click('#pauseBtn')
    p.click('#settingsBtn')
    assert p.inner_text('#appVersion') == RELEASE['version']
    assert p.inner_text('#appDate') == (RELEASE['date'] or '待确认')
    calls = []
    responses = [dict(RELEASE,version='1.10.0',date='2026-12-01',notes='测试更新'), RELEASE,
                 None, dict(RELEASE,channel='other'), dict(RELEASE,date='2026-02-30'), RELEASE]

    def serve(route):
        calls.append(route.request.url)
        item=responses.pop(0)
        if item is None:
            route.abort('internetdisconnected')
        else:
            route.fulfill(json=item,headers={'Access-Control-Allow-Origin': '*'})

    p.route(MANIFEST, serve)
    p.evaluate("""() => {const b=document.getElementById('checkUpdate'); b.click(); b.click();
        if(!b.disabled || !b.textContent.includes('检查中')) throw Error('pending state')}""")
    p.wait_for_selector('#updateLink')
    assert calls == [MANIFEST]
    assert all(s in p.inner_text('#updateStatus') for s in ['1.10.0','2026-12-01','测试更新'])
    assert p.get_attribute('#updateLink','href') == RELEASE['page']
    assert p.get_attribute('#updateLink','target') == '_blank'
    for expected in ['已是最新版本','检查失败','检查失败','检查失败','已是最新版本']:
        p.click('#checkUpdate')
        p.wait_for_function("!document.getElementById('checkUpdate').disabled")
        assert expected in p.inner_text('#updateStatus'), p.inner_text('#updateStatus')
        assert p.is_hidden('#updateLink')
        if expected=='检查失败':
            assert '重试' in p.inner_text('#checkUpdate')
    assert not responses
    p.evaluate("NSRelease.page=''")
    p.click('#checkUpdate')
    assert '未配置' in p.inner_text('#updateStatus')
    p.click('#settings [data-close]')
    assert p.is_visible('#paused')
    p.click('#resumeBtn')
    assert p.input_value('#phyInput') == '42'
    assert p.url == URL+'#physics'
    print('OK release panel, platform, repeated request, newer, current, offline, bad data, retry and paused input')


def check_widths(p):
    for width in [320,360,375,390,414,560,561,700,768,851,980,1001,1024,1181,1366]:
        p.set_viewport_size(dict(width=width,height=820))
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), width
        assert p.evaluate('document.querySelector(".stage").scrollWidth<=document.querySelector(".stage").clientWidth'), width


def mobile(p):
    p.context.set_offline(True)
    p.goto(URL+'#physics')
    p.click('.phy-book')
    p.fill('#atlasSearch','电子有多重')
    p.locator('.atlas-entry').first.click()
    p.tap('#phyRange')
    assert p.input_value('#phyInput') != ''
    p.fill('#phyInput','9.11')
    p.tap('#phyPower')
    assert p.inner_text('#phySign') == '−'
    p.fill('#phyExponent','31')
    assert p.input_value('#phyInput') == '9.11e-31'
    p.tap('#phySign')
    assert p.input_value('#phyInput') == '9.11e31'
    p.tap('#phySign')
    p.tap('#phyDone')
    p.tap('#phySubmit')
    assert p.inner_text('.phy-points strong') == '100'
    p.tap('.phy-next')
    p.tap('.phy-book')
    p.fill('#atlasSearch','太空里的阳光')
    p.locator('.atlas-entry').first.tap()
    score(p,'1.35 kW/m2',100)
    p.tap('.phy-factors button[value="2"]')
    assert '340.3 W/m²' in p.inner_text('.phy-graph .selected')
    p.tap('.phy-ask')
    p.get_by_role('button',name='340.3 W/m²',exact=True).tap()
    assert '猜对了' in p.inner_text('.phy-lab')
    check_widths(p)
    p.tap('.phy-next')
    p.tap('.phy-book')
    p.fill('#atlasSearch','电解电容器')
    p.locator('.atlas-entry').first.tap()
    check_widths(p)
    score(p,'500 V/um',100)
    assert 'V/μm' in p.inner_text('.phy-values')
    print('OK offline, phone slider, signed exponent, lab, unit aliases and 15 widths')


def all_scenes(p):
    p.goto(URL+'#physics')
    count=p.evaluate("""() => {
      const box=document.createElement('div');
      let total=0;
      for(const entry of Physics.catalog)for(const q of entry.variants){
        for(const solved of [true,false]){
          box.innerHTML=PhysicsArt(q,solved);
          if (!box.querySelector('svg') || /NaN|undefined|Infinity/.test(box.innerHTML)) throw Error('art '+q.id);
          if(!!box.querySelector('.phy-guides')!==(q.topic==='visual'&&solved)) throw Error('overlay '+q.id);
        }
        total++;
      }
      return total;
    }""")
    assert count==308
    print('OK render all 308 SVG scenes')


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome', headless=True)
        errors=[]
        page=start(browser,errors)
        play_intro(page)
        atlas_and_save(page)
        check_updates(page)
        all_scenes(page)
        page.close()
        phone=start(browser,errors,is_mobile=True,has_touch=True,viewport=dict(width=390,height=844))
        mobile(phone)
        browser.close()
        assert not errors,errors
        print('OK no page or SVG errors')
