import { currentUser } from '@clerk/nextjs/server'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'
import { redirect } from 'next/navigation'

const tiers = ['free', 'silver', 'gold', 'platinum'] as const

export default async function EventsPage() {
  const user = await currentUser()

  if (!user) {
    return redirect('/sign-in')
  }

  const userTier = (user.publicMetadata.tier || 'free') as (typeof tiers)[number]
  const allowedTiers = tiers.slice(0, tiers.indexOf(userTier) + 1)

  const { data: events } = await supabase
    .from('events')
    .select('*')
    .in('tier', allowedTiers)

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Welcome, {userTier.toUpperCase()} User</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {events?.map((event) => (
          <div key={event.id} className="bg-white border shadow rounded p-4">
            <Image
              src={event.image_url}
              alt={event.title}
              width={300}
              height={200}
              className="rounded mb-2"
            />
            <h2 className="text-lg font-semibold">{event.title}</h2>
            <p className="text-sm text-gray-600 mb-1">{event.description}</p>
            <p className="text-xs text-gray-400">{new Date(event.event_date).toDateString()}</p>
            <span className={`mt-2 inline-block text-xs font-bold px-2 py-1 rounded
              ${event.tier === 'free' ? 'bg-green-100 text-green-800' :
                event.tier === 'silver' ? 'bg-gray-200 text-gray-800' :
                event.tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                'bg-purple-100 text-purple-800'}
            `}>
              {event.tier.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </main>
  )
}
