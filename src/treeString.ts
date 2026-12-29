// Draws a nested object as a tree of lines, for toString().
//
// Ported from treeify 1.1.0 (asTree with values shown), MIT License,
// Copyright (c) 2012-2018 Luke Plaster.

function makePrefix (key: string, last: boolean): string {
  let str = last ? '└' : '├'
  if (key) {
    str += '─ '
  } else {
    str += '──┐'
  }
  return str
}

function growBranch (key: string, root: any, last: boolean, lastStates: any[][], lines: string[]): void {
  let line = ''
  let circular = false
  const lastStatesCopy = lastStates.slice(0)

  if (lastStatesCopy.push([root, last]) && lastStates.length > 0) {
    lastStates.forEach((lastState, idx) => {
      if (idx > 0) {
        line += (lastState[1] ? ' ' : '│') + '  '
      }
      if (!circular && lastState[0] === root) {
        circular = true
      }
    })

    line += makePrefix(key, last) + key
    if (typeof root !== 'object' || root instanceof Date) {
      line += ': ' + root
    }
    if (circular) {
      line += ' (circular ref.)'
    }

    lines.push(line)
  }

  if (!circular && typeof root === 'object') {
    const keys: string[] = []
    for (const branch in root) {
      if (Object.prototype.hasOwnProperty.call(root, branch)) {
        keys.push(branch)
      }
    }

    keys.forEach((branch, index) => {
      growBranch(branch, root[branch], index + 1 === keys.length, lastStatesCopy, lines)
    })
  }
}

export function asTree (obj: any): string {
  const lines: string[] = []
  growBranch('.', obj, false, [], lines)
  return lines.map(line => line + '\n').join('')
}

export default asTree
