import { add } from '@autospace/sample-lib'

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-cente">
      {add(3, 5)}
    </main>
  )
}
