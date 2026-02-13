const { readFile } = require('fs').promises
const { join } = require('path')
const fs = require('fs')

const chapter = process.argv[2]
const step = process.argv[3]

const src = join(__dirname, 'latex', `${chapter}.tex`)
const dst = join(__dirname, 'latex', `${chapter}_.tex`)
const cpt = join(__dirname, 'latex', `${chapter}.cpt`)

let output = new Array()
let captions = new Array()

if (step == 1) {
  step1()
} else {
  step2()
}

async function step1() {
  try {
    const writerDst = fs.createWriteStream(dst, {encoding: 'latin1'})
    const data = await readFile(src, {encoding: 'latin1'})
    const text = data.toString().split("\n")
    text.forEach(line => {
      if (!line.match(new RegExp("^%"))) {
        output.push(line)
      }
    })
    convertFigures()
    output.forEach(line => writerDst.write(`${line}\n`))
  } catch (error) {
    console.log(error)
  }
}

async function step2() {
  try {
    const dataOutput = await readFile(dst, {encoding: 'latin1'})
    output = dataOutput.toString().split("\n")
    const dataCpt = await readFile(cpt, {encoding: 'latin1'})
    captions = dataCpt.toString().split("\n").map(elem => elem.split(/-->\s*/)[1])
    insertCaptions()
  } catch (error) {
    console.log(error)
  }
}

function convertFigures() {
  let nbFigure = 1
  let writerCpt
  if (step == 1)
    writerCpt = fs.createWriteStream(cpt, {encoding: 'latin1'})
  for (let i = 0; i < output.length; i++) {
    const line = output[i]
    if (line.includes('includegraphics')) {
      const id = ((line.split(/\./)[0]).split('/').reverse())[0]
      if (step == 1) {
        writerCpt.write(`.${nbFigure}\t--> \n`)
        nbFigure++
      }
      const label = `    \\label{fig:${id}}`
      let insertion = [
        '\\begin{figure}[h]', '    \\centering', line, `    \\caption{}`, label, `\\end{figure}(Abb. \\ref{fig:${id}})`
      ]
      output.splice(i - 2, 5, ...insertion)
      i += 3
    }
  }
}

function insertCaptions() {
  let count = 0
  for (let i = 0; i < output.length; i++) {
    let line = output[i]
    if (line.includes('caption')) {
      const caption = captions[count]
      line = `    \\caption{${caption}}`
      output[i] = line
      count++
    }
  }
  const writerDst = fs.createWriteStream(dst, {encoding: 'latin1'})
  output.forEach(line => writerDst.write(`${line}\n`))
}



