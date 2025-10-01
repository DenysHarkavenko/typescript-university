const someWord: string = "World"
const count: number = 3
const isActive: boolean = true

function greet(n: string, times: number, loud: boolean): string {
  const msg = `Hello, ${n}!`
  return loud ? msg.toUpperCase().repeat(times) : Array(times).fill(msg).join(" ")
}

console.log(greet(someWord, count, isActive))