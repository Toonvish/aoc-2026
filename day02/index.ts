const values: Record<string, number> = {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

function runProgram(text: string) {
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
    return path
}

async function main_01() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()

    console.log("Result1:", runProgram(text))
}

async function main_02() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()
    const sortedText = text.split("").sort((a, b) => {
        return (values[b] ?? 0) - (values[a] ?? 0)
    }).join("")

    console.log("Result1:", runProgram(sortedText))
}

main_01()
main_02()
