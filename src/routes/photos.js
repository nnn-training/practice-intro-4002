const { Hono } = require('hono')

const app = new Hono()

app.get('/', (c) => {
    return c.text('Some Photos')
})
app.get('/:title', (c) => { // /:title は動的ルートパラメータ
    const title = c.req.param('title')
    return c.text(title)
})

module.exports = app