export const add = (a, b) => a + b
export const subtract = (a, b) => a - b

export function multiply(a, b) {
    return a * b
}

export function name(name) {
    return `Hello ${name}`
}

// Default Export
export default function greet(msg) {
    return `Message is ${msg}`
}