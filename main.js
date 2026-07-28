let banner = [
    {
        id: 1,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-06-09/He2w8ZQgOOe2GkGJ4K3sLlOLMu95x8l0q7PsD9OHCObegBH1iFESXf7q7Bil.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-06-09/1myg4agmnLFyEkOmZTA1mUK0TF8JnmqxOG8wp4DJUd4QJb7ozWdlA71TqklO.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-06-02/KyLeWCMA0GWr0Sjoywl8K1cxRDZek2I6sgDvT720QOzkGybylmMfhaG8xgoF.png'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-05-14/iP150uSD2GuLLmoMMSkb5lkiLOdUc5A4XonHr2bliV7DyuAvUkU1yHihMRxk.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-04-29/tCo3AegxIZswPpZx8djNxHbVEy5MZWCzG8b1U6hpAYU9MOfge99NN0nzrE8h.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-04-29/yug8enUm7CrFSaghMsuTTG8kclsWqDx0ZAH8hkrwurYQ5mZMZCxXJmBdpOeM.png'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-04-23/LTpBNioks5Y1tq3kjFVPQRNhbMcENTLbRR3jR3DSbr4tnIypV3vXn6Wb0Mwz.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-03-26/PXYC8qjBTJRfZvPo07NG90MwPv47mgptqF9yZNPVguwBWqbXAF7nJg5m4xG7.png'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/iuuXk0JufCY1V2d8xp9v6bccNmawQPLy0qVlyoVQrt6d20xLzS4XZR8QyXNg.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-02-05/4o9LAWRolLHeHsi8r3SflevBTD0Z3VpgfB8TshsRrg50DbfWG9Xwt62rXYtw.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2026-02-04/OhqP8k9ewrrZOpgIcfDpF19RHGbxb7btCCllJNvRJIqzqFUYstCbDK3FtZMk.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/mVFIZdQpf8xnl5OiI1ehfQOfwm5a72gOPLRE4xLm3wSF0Fe3oM2fkvGz4P5R.png'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2025-12-18/X1BdyAedZfOzyXip2u8u0FfspT6ZQzS3Arif7TsRmt6T2NbK2PEZR3B8KBa5.png'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2025-12-25/lIjzFI0MqSMmLXzDMBLsINkcCsW4HhKHzhaxZendZPBAeBs0NPeR2ZvgWdKc.jpg'
    },
    {
        id: 2,
        img: 'https://olcha.uz/image/1400x460/sliders/ru/cdn_1/2025-12-18/UrNQWKtTPBRsLAfk6zpIk33lHLUecLc3LTDelRO0YHV4KbDew1D2mtgfoOMV.jpg'
    },



]

const swiperWrapper = document.querySelector('.swiper-wrapper')
const productsGrid = document.getElementById('productsGrid')
const searchInput = document.getElementById('searchInput')

const products = [
    {
        id: 1,
        title: 'iPhone 17 Pro Max',
        subtitle: '✓ Оригинал',
        price: 19700000,
        oldPrice: 24200000,
        payment: '2 308 000 сум x 12 мес',
        badge: '-19%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
    {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
       {
        id: 2,
        title: 'iPhone 17 Pro',
        subtitle: '✓ Оригинал',
        price: 19100000,
        oldPrice: 23100000,
        payment: '2 237 000 сум x 12 мес',
        badge: '-18%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ji6Hq3G4tIYbQQnAoKsECBXqHF1q0jPBrk31h0QgnEjdW7MgvqBhERJ3NjqO.jpg'
    },
    {
        id: 3,
        title: 'Apple iPhone 16 Pro Max 256 ГБ Desert Titanium',
        subtitle: '✓ Оригинал',
        price: 16899000,
        oldPrice: 19899000,
        payment: '1 979 000 сум x 12 мес',
        badge: '-16%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/or77ggsCbdgaKgsxLrMkyXLOGt7itOTjdUwKbovxFZC0JCRaBQVNqiTGMMJN.jpg'
    },
     {
        id: 3,
        title: 'Apple iPhone 16 Pro Max 256 ГБ Desert Titanium',
        subtitle: '✓ Оригинал',
        price: 16899000,
        oldPrice: 19899000,
        payment: '1 979 000 сум x 12 мес',
        badge: '-16%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/or77ggsCbdgaKgsxLrMkyXLOGt7itOTjdUwKbovxFZC0JCRaBQVNqiTGMMJN.jpg'
    },
     {
        id: 3,
        title: 'Apple iPhone 16 Pro Max 256 ГБ Desert Titanium',
        subtitle: '✓ Оригинал',
        price: 16899000,
        oldPrice: 19899000,
        payment: '1 979 000 сум x 12 мес',
        badge: '-16%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/or77ggsCbdgaKgsxLrMkyXLOGt7itOTjdUwKbovxFZC0JCRaBQVNqiTGMMJN.jpg'
    },
     {
        id: 3,
        title: 'Apple iPhone 16 Pro Max 256 ГБ Desert Titanium',
        subtitle: '✓ Оригинал',
        price: 16899000,
        oldPrice: 19899000,
        payment: '1 979 000 сум x 12 мес',
        badge: '-16%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/or77ggsCbdgaKgsxLrMkyXLOGt7itOTjdUwKbovxFZC0JCRaBQVNqiTGMMJN.jpg'
    },
     {
        id: 3,
        title: 'Apple iPhone 16 Pro Max 256 ГБ Desert Titanium',
        subtitle: '✓ Оригинал',
        price: 16899000,
        oldPrice: 19899000,
        payment: '1 979 000 сум x 12 мес',
        badge: '-16%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/or77ggsCbdgaKgsxLrMkyXLOGt7itOTjdUwKbovxFZC0JCRaBQVNqiTGMMJN.jpg'
    },
    {
        id: 4,
        title: 'Samsung Galaxy S25 Ultra',
        subtitle: '✓ Оригинал',
        price: 14500000,
        oldPrice: 17100000,
        payment: '1 699 000 сум x 12 мес',
        badge: '-15%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/UNLNN7bZgVzEXcAo0f3p0CrQmYbwkCaz0OKRRyd5RXJ1IF5juRExPHAWg1qJ.jpg'
    },
    {
        id: 5,
        title: 'Honor X9d 5G Red 8/256 GB',
        subtitle: '✓ Оригинал',
        price: 4199000,
        oldPrice: 4899000,
        payment: '492 000 сум x 12 мес',
        badge: '-15%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/ZMIHNs7C9lsiEDdS2jKlmaothzjxnIOlNJlk9hgmGawCUhnnPQInGq3Es6cb.jpg'
    },
    {
        id: 6,
        title: 'Samsung Galaxy A56 5G',
        subtitle: '✓ Оригинал',
        price: 4455000,
        oldPrice: 5200000,
        payment: '522 000 сум x 12 мес',
        badge: '-15%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/tfYfv9hWVlvFYu8MeFY83uZ3rhbRnvwzXxF31ydxsvDP4xC04CkbRisCbReh.jpg'
    },
    {
        id: 6,
        title: 'Samsung Galaxy A56 5G',
        subtitle: '✓ Оригинал',
        price: 4455000,
        oldPrice: 5200000,
        payment: '522 000 сум x 12 мес',
        badge: '-15%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/tfYfv9hWVlvFYu8MeFY83uZ3rhbRnvwzXxF31ydxsvDP4xC04CkbRisCbReh.jpg'
    },
    {
        id: 6,
        title: 'Samsung Galaxy A56 5G',
        subtitle: '✓ Оригинал',
        price: 4455000,
        oldPrice: 5200000,
        payment: '522 000 сум x 12 мес',
        badge: '-15%',
        image: 'https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2026-02-25/tfYfv9hWVlvFYu8MeFY83uZ3rhbRnvwzXxF31ydxsvDP4xC04CkbRisCbReh.jpg'
    },
]

function formatSum(value) {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' сум'
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function renderProducts(list, query = '') {
    productsGrid.innerHTML = ''

    if (!list || list.length === 0) {
        productsGrid.innerHTML = '<p class="no-results">not found</p>'
        return
    }

    const q = query.trim().toLowerCase()

    list.forEach((product) => {
        const card = document.createElement('div')
        card.className = 'product-card'

        let titleHTML = product.title
        if (q && product.title.toLowerCase().includes(q)) {
            const rx = new RegExp(`(${escapeRegExp(q)})`, 'ig')
            titleHTML = product.title.replace(rx, '<mark>$1</mark>')
        }

        card.innerHTML = `
            <div class="product-badge">${product.badge}</div>
            <button class="wishlist-btn">♡</button>
            <button class="chart-btn">📊</button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3>${titleHTML}</h3>
                <p class="original">${product.subtitle}</p>
                <p class="price">${formatSum(product.price)}</p>
                <p class="old-price">${formatSum(product.oldPrice)}</p>
                <p class="payment">${product.payment}</p>
                <div class="product-actions">
                    <button class="purchase-btn" data-id="${product.id}">Купить</button>
                    <button class="buy-btn" data-id="${product.id}">В рассрочку</button>
                </div>
            </div>
        `

        productsGrid.append(card)
    })
}



function handleSearch() {
    const query = searchInput.value
    const q = query.trim().toLowerCase()
    if (!q) {
        renderProducts(products)
        return
    }

    const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(q)
    )

    renderProducts(filtered, q)
}

renderProducts(products)

swiperWrapper.innerHTML = ''

banner.forEach((e) => {
    const swiperSlide = document.createElement('div')
    swiperSlide.className = 'swiper-slide'
    swiperSlide.innerHTML = `<img src="${e.img}" alt="">`
    swiperWrapper.append(swiperSlide)
})

searchInput.addEventListener('input', handleSearch)

