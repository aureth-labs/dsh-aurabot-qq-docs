// The repositories build independently. Refresh this checked-in copy when
// changing the shared Pages implementation in the market repository.
import { copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const market = resolve(process.argv[2] || '../dsh-aurabot-qq-market-dev')
for (const file of ['motion.ts', 'motion.css']) {
  await copyFile(resolve(market, 'src/landing', file), resolve('docs/.vitepress/theme', file))
}
