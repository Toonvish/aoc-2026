const values: Record<string, number> = {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

async function main_01() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()

    let current = "r"
    let path = 0
    for (let i = 0; i < text.length; i++) {
        const char = text[i]
        if (!char) throw new Error(`Text char undefined at position: ${i}`);
        let distance = (values[char] ?? 0) - (values[current] ?? 0)
        if (distance < 1) distance += 6
        path += distance
        current = char
    }
    console.log("Result1:", path)
}

async function main_02() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()
    const sortedText = text.split("").sort((a, b) => {
        return (values[b] ?? 0) - (values[a] ?? 0)
    }).join("")

    let current = "r"
    let path = 0
    for (let i = 0; i < sortedText.length; i++) {
        const char = sortedText[i]
        if (!char) throw new Error(`Text char undefined at position: ${i}`);
        let distance = (values[char] ?? 0) - (values[current] ?? 0)
        if (distance < 1) distance += 6
        path += distance
        current = char
    }
    console.log("Result2:", path)
}

main_01()
main_02()
