import { AlertTriangle } from 'lucide-react'
import React from 'react'
import { Loader } from './Loader'
import { Button } from './ui/button'

type QueryLoaderProps = {
  isLoading: boolean
  isError: boolean
  error?: unknown
  refetch: () => void
  children: React.ReactNode
}

export function QueryLoader({ isLoading, isError, error, refetch, children }: QueryLoaderProps) {
  if (isLoading) {
    return <Loader />
  }
  if (isError) {
    let errorMessage = 'Unknown error'
    if (typeof error === 'string') {
      errorMessage = error
    } else if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') {
      errorMessage = error.message
    }
    return (
      <div className='flex flex-col items-center justify-center w-full h-full gap-4 p-6'>
        <AlertTriangle className='w-10 h-10 text-destructive' />
        <div className='text-destructive font-semibold'>An error occurred</div>
        <div className='text-sm text-muted-foreground max-w-md text-center'>{errorMessage}</div>
        <Button variant='outline' onClick={refetch}>
          Retry
        </Button>
      </div>
    )
  }
  return <div className='w-full h-full'>{children}</div>
}
