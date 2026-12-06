import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

// Docs-only CI skips some media owners; check index paths because GitHub cannot render uncommitted docs-site/feature-wall assets.
const TRANSLATED_README_DIR = path.join('docs', 'readme')
const EXTERNAL_TARGET = /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i
const HTML_ATTRIBUTE = /\b(src|srcset|href)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi
// CommonMark allows spaces and parentheses inside an angle-bracket destination.
const MARKDOWN_LINK = /(!?)\[[^\]]*\]\((?:<([^<>\n]*)>|([^)\s]+))(?:\s+"[^"]*")?\)/g

function readmeFiles(root) {
  const translated = readdirSync(path.join(root, TRANSLATED_README_DIR))
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => path.posix.join('docs', 'readme', name))
  return ['README.md', ...translated]
}

// Bound ls-files to referenced pathspecs; full-tree output overflows the child buffer.
function trackedFiles(root, candidates) {
  if (candidates.length === 0) {
    return new Set()
  }
  const stdout = execFileSync(
    'git',
    ['--literal-pathspecs', 'ls-files', '-z', '--', ...candidates],
    { cwd: root, encoding: 'utf8' }
  )
  return new Set(stdout.split('\0').filter(Boolean))
}

function* srcsetTargets(value) {
  let position = 0
  while (position < value.length) {
    while (position < value.length && /[\t\n\f\r ,]/.test(value[position])) {
      position++
    }
    if (position === value.length) {
      return
    }
    const start = position
    while (position < value.length && !/[\t\n\f\r ]/.test(value[position])) {
      position++
    }
    let end = position
    while (value[end - 1] === ',') {
      end--
    }
    // HTML URL tokens can contain commas; trailing commas end a URL-only candidate.
    yield value.slice(start, end)
    if (end < position) {
      continue
    }
    let inParentheses = false
    while (position < value.length) {
      const character = value[position++]
      if (character === '(') {
        inParentheses = true
      } else if (character === ')') {
        inParentheses = false
      } else if (character === ',' && !inParentheses) {
        break
      }
    }
  }
}

function* localTargets(markdown) {
  for (const [, attribute, doubleQuoted, singleQuoted] of markdown.matchAll(HTML_ATTRIBUTE)) {
    const value = doubleQuoted ?? singleQuoted
    const name = attribute.toLowerCase()
    // Only srcset lists candidates; each begins with its URL. src/href hold one whole URL.
    const targets = name === 'srcset' ? srcsetTargets(value) : [value.trim()]
    for (const target of targets) {
      if (target) {
        yield [target, name === 'href']
      }
    }
  }
  for (const [, image, angleDestination, bareDestination] of markdown.matchAll(MARKDOWN_LINK)) {
    yield [angleDestination ?? bareDestination, image === '']
  }
}

// Decode only valid escape runs so a literal `%` in a file name stays as written.
function decodePercentEscapes(value) {
  return value.replace(/(?:%[0-9a-f]{2})+/gi, (escapes) => {
    try {
      return decodeURIComponent(escapes)
    } catch {
      return escapes
    }
  })
}

function resolveTarget(readme, target) {
  const bare = target.split(/[?#]/)[0]
  if (!bare) {
    return null
  }
  const resolved = path.posix.normalize(
    path.posix.join(path.posix.dirname(readme), decodePercentEscapes(bare))
  )
  return resolved === '..' || resolved.startsWith('../') ? null : resolved
}

function collectLinks(root) {
  const links = []
  for (const readme of readmeFiles(root)) {
    const markdown = readFileSync(path.join(root, readme), 'utf8')
    const targets = new Map()
    for (const [target, allowDirectory] of localTargets(markdown)) {
      if (!EXTERNAL_TARGET.test(target)) {
        targets.set(target, (targets.get(target) ?? true) && allowDirectory)
      }
    }
    for (const [target, allowDirectory] of targets) {
      links.push({ readme, target, resolved: resolveTarget(readme, target), allowDirectory })
    }
  }
  return links
}

export function findBrokenReadmeLinks(root) {
  const links = collectLinks(root)
  const candidates = [
    ...new Set(
      links
        .map(({ resolved }) => resolved?.replace(/\/$/, ''))
        .filter((entry) => entry && entry !== '.')
    )
  ]
  const tracked = trackedFiles(root, candidates)
  const directories = new Set(['.'])
  for (const file of tracked) {
    let directory = path.posix.dirname(file)
    while (!directories.has(directory)) {
      directories.add(directory)
      directory = path.posix.dirname(directory)
    }
  }
  return links
    .filter(
      ({ resolved, allowDirectory }) =>
        resolved === null ||
        (!tracked.has(resolved) &&
          !(allowDirectory && directories.has(resolved.replace(/\/$/, ''))))
    )
    .map(({ readme, target, resolved }) => ({ readme, target, resolved }))
}

export function main(root = process.cwd()) {
  const broken = findBrokenReadmeLinks(root)
  if (broken.length > 0) {
    console.error(`README local link check failed with ${broken.length} broken link(s):`)
    for (const { readme, target, resolved } of broken) {
      console.error(
        `- ${readme}: ${target} -> ${resolved ?? 'outside the repository'} is not tracked`
      )
    }
    return 1
  }
  console.log('README local link check passed.')
  return 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main())
}
