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

function calcDiff(tree1: [number, number], tree2: [number, number]) {
    return ((tree2[0] - tree1[0]) ** 2) + ((tree2[1] - tree1[1]) ** 2)
}

async function main_02() {
    const file = Bun.file(`${__dirname}/input.txt`)
    const text = (await file.text()).trim()

    const lines = text.split("\n")
    const trees: [number, number][] = []
    let result = 0

    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y].length; x++) {
            if (lines[y][x] === "#")
                trees.push([x, y])
        }
    }

    for (let i = 0; i < trees.length; i++) {
        for (let j = i + 1; j < trees.length; j++) {
            const diff = calcDiff(trees[i], trees[j])
            const diagonal = 2 * diff 
            for (let k = j + 1; k < trees.length; k++) {
                if (diff === calcDiff(trees[i], trees[k]) && calcDiff(trees[j], trees[k]) === diagonal) {
                    for (let l = k + 1; l < trees.length; l++) {
                        if (calcDiff(trees[i], trees[l]) === diagonal && diff === calcDiff(trees[k], trees[l]) && diff === calcDiff(trees[j], trees[l]))
                            result++
                    }
                }
            }
        }
    }

    console.log("Result2:", result)
}
main_01()
main_02()
