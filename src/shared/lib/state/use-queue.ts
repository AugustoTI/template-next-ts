import React from 'react'

export interface CustomQueue<T> {
  add: (element: T) => void
  remove: () => T | undefined
  clear: () => void
  first: T | undefined
  last: T | undefined
  size: number
  queue: T[]
}

export function useQueue<T>(initialValue: T[] = []): CustomQueue<T> {
  const [queue, setQueue] = React.useState<T[]>(initialValue)
  const queueRef = React.useRef<T[]>(initialValue)

  const updateQueue = React.useCallback((nextQueue: T[]) => {
    queueRef.current = nextQueue
    setQueue(nextQueue)
  }, [])

  const add = React.useCallback(
    (element: T) => {
      updateQueue([...queueRef.current, element])
    },
    [updateQueue],
  )

  const remove = React.useCallback(() => {
    const [removedElement, ...rest] = queueRef.current

    updateQueue(rest)

    return removedElement
  }, [updateQueue])

  const clear = React.useCallback(() => {
    updateQueue([])
  }, [updateQueue])

  return {
    add,
    remove,
    clear,
    first: queue[0],
    last: queue[queue.length - 1],
    size: queue.length,
    queue,
  }
}
