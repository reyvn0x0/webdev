const { readFile, writeFile } = require('fs')

const copy = (src, dst) => {
  readFile(src, (err, data) => {
    if (err) {
      console.error(err)
    } else {
      writeFile(dst, data, (err2) => {
        if (err2) {
          console.error(err2)
        } else {
          console.log('Copied file successfully')
        }
      })
    }
  })
}
copy(__dirname + '/test.txt', __dirname + '/copy.txt')