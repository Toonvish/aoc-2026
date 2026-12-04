async function main_01() {
    const file = Bun.file(`${__dirname}/example.txt`)
    const text = (await file.text()).trim()

    const colors = ["r", "g", "b", "o", "v", "y"]
    const lines = text.split("\n")
    let result = 0

    for (const line of lines) {
        let sequence = ""
        const lineSet = new Set(line)
        if (Array.from(lineSet).length === 1 || (lineSet.has("?") && Array.from(lineSet).length === 2)) {
            result += 1
            break
        }

        for (let i = 0; i < line.length; i++) {
            if (sequence === "") {
                sequence += line[i]
                continue
            }

            let sequences = [sequence]
            if (sequence.includes("?")) {
                sequences = []
                for (let i = 0; i < sequence.length; i++) {
                    if (sequence[i] !== "?") continue
                    for (const color of colors) {
                        const updated = sequence.split("")
                        updated[i] = color
                        sequences.push(updated.join(""))
                    }
                }
            }

            let success = false
            for (const sequence of sequences) {
                let pointer = 0
                for (let j = i; j < line.length; j++) {
                    // console.log(sequence, sequence[pointer % sequence.length], line[j], j)
                    if (sequence[pointer % sequence.length] !== line[j]) {
                        break
                    }
                    pointer++
                    if (j === line.length - 1) {
                        success = true
                        console.log(sequence)
                    }
                }
            }
            if (success) break
            sequence += line[i]
        }

        result += sequence.length
    }


    console.log("Result1:", result)
}


async function main_02() {
    const file = Bun.file(`${__dirname}/example.txt`)
    const text = (await file.text()).trim()
    let result = 0


    console.log("Result2:", result)
}
main_01()
main_02()
