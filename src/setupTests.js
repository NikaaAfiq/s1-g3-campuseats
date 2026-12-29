//Add matchers such as toBeInTheDocument() and toBeDidsabled() to expect().
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
    cleanup()
    localStorage.clear()
})