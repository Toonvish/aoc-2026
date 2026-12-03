async function main_01() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()

    const lines = text.split("\n")
    let result = 0

    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === "#") {
                for (let i = x + 1; i < lines[y].length; i++) {
                    if (lines[y][i] === "#") {
                        const diff = i - x
                        if (lines[y + diff]?.[x + diff] === "#" && lines[y + diff]?.[x] === "#")
                            result++
                    }
                }
            }
        }
    }

    console.log("Result1:", result)
}


function round(value: number): number {
    return Number.parseFloat(value.toFixed(5))
}

async function main_02() {
    const file = Bun.file(`${__dirname}/example.txt`)
    const text = (await file.text()).trim()

    const lines = text.split("\n")
    const trees = []
    let result = 0

    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === "#")
                trees.push([x, y])
        }
    }

    for (let i = 0; i < trees.length; i++) {
        const diffs = []
        for (let j = i + 1; j < trees.length; j++) {
            const diff = round(Math.sqrt(((trees[j][0] - trees[i][0]) ** 2) + ((trees[j][1] - trees[i][1]) ** 2)))
            diffs.push(diff)
            // const diagonal = Math.sqrt(2) * diff
            // console.log(diff, diagonal)
        }
        // console.log(diffs)
        for (let k = 0; k < diffs.length; k++) {
            const set = new Set(diffs.slice(k + 1))
            if (set.has(diffs[k]) && set.has(round(Math.sqrt(2) * diffs[k])))
                result++

        }
    }

    console.log("Result2:", result)
}
main_01()
main_02()
