const element = id => document.getElementById(id)
const show = (id, value) => { element(id).textContent = value ?? 'empty' }
const workers = navigator.serviceWorker
const key = 'portico-pwa-probe'
const cacheKey = new URL('./sentinel', location.href).href
show('origin', location.origin)
show('secure', String(isSecureContext))
show('api', workers ? 'available' : 'unavailable')

async function marker(networkOnly) {
    const response = await fetch(networkOnly ? './version.js?network' : './version.js', { cache: 'no-store' })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const source = response.headers.get('X-Probe-Source') || 'network'
    const version = /"(v[12])"/.exec(await response.text())
    if (!version) throw new Error('invalid marker')
    return version[1] + (networkOnly ? '' : ' / ' + source)
}

async function cacheStorage(value) {
    if (!window.caches) return 'unavailable'
    if (value) await (await caches.open(key)).put(cacheKey, new Response(value))
    return (await caches.match(cacheKey, { cacheName: key }))?.text()
}

function database(value) {
    return new Promise((resolve, reject) => {
        const open = indexedDB.open(key, 1)
        open.onupgradeneeded = () => open.result.createObjectStore('markers')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
            const db = open.result
            const tx = db.transaction('markers', value ? 'readwrite' : 'readonly')
            const store = tx.objectStore('markers')
            if (value) store.put(value, key)
            const read = store.get(key)
            tx.oncomplete = () => resolve(read.result)
            tx.onabort = () => reject(tx.error)
            db.close()
        }
    })
}

async function report(id, read) {
    try { show(id, await read()) }
    catch (error) { show(id, error.name + ' ' + error.message) }
}

const observed = new WeakSet()
function observe(registration) {
    if (!registration) return
    function track() {
        const worker = registration.installing || registration.waiting || registration.active
        if (!worker || observed.has(worker)) return
        observed.add(worker)
        const states = []
        function record() {
            states.push(worker.state)
            show('state', states.join(' → '))
        }
        worker.addEventListener('statechange', record)
        record()
    }
    if (!observed.has(registration)) {
        observed.add(registration)
        registration.addEventListener('updatefound', track)
    }
    track()
}

async function check(write = false) {
    show('controlled', workers?.controller ? 'yes' : 'no')
    await Promise.all([
        report('registration', async () => {
            if (!workers) return 'unavailable'
            const registration = await workers.getRegistration()
            observe(registration)
            return registration ? 'registered' : 'none'
        }),
        report('network', () => marker(true)),
        report('asset', () => marker(false))
    ])
    const value = write ? 'seed-' + await marker(true) : undefined
    await Promise.all([
        report('cache', () => cacheStorage(value)),
        report('local', () => {
            if (value) localStorage.setItem(key, value)
            return localStorage.getItem(key)
        }),
        report('db', () => database(value))
    ])
}

async function run(label, action) {
    show('status', label + '…')
    try {
        await action()
        show('status', label + ' complete. Check each row.')
    } catch (error) { show('status', label + ' • ' + error.name + ' ' + error.message) }
}

element('register').disabled = element('update').disabled = !workers
element('register').onclick = () => run('Register', async () => {
    observe(await workers.register('./sw.js', { updateViaCache: 'none' }))
    await check()
})
element('update').onclick = () => run('Update', async () => {
    const registration = await workers.getRegistration()
    if (!registration) throw new Error('Register first')
    observe(registration)
    await registration.update()
    await check()
})
element('reload').onclick = () => location.reload()
element('seed').onclick = () => run('Write', () => check(true))
element('check').onclick = () => run('Read', () => check())
workers?.addEventListener('controllerchange', () => run('Controller change', () => check()))
run('Read', () => check())
