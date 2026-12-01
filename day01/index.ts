async function main_01() {
    const file = Bun.file(`${__dirname}/input.txt`)

    const text = await file.text()
    const map = new Map<number, number>()
    const lines = text.split("\n").filter(t => t.length > 0)
    const numbers = lines.map(v => Number.parseInt(v))
    numbers.forEach(v => {
        map.set(v, (map.get(v) ?? 0) + 1)
    })
    const sorted = Array.from(map).sort((a, b) => {
        if (a[1] > b[1]) return -1
        if (a[1] < b[1]) return 1
        return 0
    })
    let result1 = sorted[0]?.[0] ?? 0
    for (let i = 1; i < 3; i++) {
        result1 *= sorted[i]?.[0] ?? 0
    }
    let result2 = sorted[sorted.length - 1]?.[0] ?? 0
    for (let i = sorted.length - 2; i > sorted.length - 4; i--) {
        result2 *= sorted[i]?.[0] ?? 0
    }
    console.log("Result1: ", result1)
    console.log("Result2: ", result2)
}
main_01()
