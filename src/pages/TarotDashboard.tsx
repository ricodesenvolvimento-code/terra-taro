import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { supabase } from "../lib/supabase"

// Tipos
interface Session {
  id: string
  client_name: string
  scheduled_at: string
  status: string
}

// Componente de Skeleton (Diretriz B)
function SkeletonCard() {
  return (
    <div className="bg-gray-800 p-4 rounded-lg animate-pulse space-y-3">
      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
      <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    </div>
  )
}

export function TarotDashboard() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSessions() {
      const { data, error } = await supabase
        .from("sessions")
        .select("*")
        .order("scheduled_at", { ascending: true })
      
      if (!error && data) {
        setSessions(data)
      }
      setLoading(false)
    }

    fetchSessions()
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-purple-400 mb-8"
      >
        Terra Tarô - Painel da Taróloga
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          sessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 p-6 rounded-lg shadow-lg border border-purple-900/30"
            >
              <h2 className="text-xl font-semibold text-purple-300">{session.client_name}</h2>
              <p className="text-gray-400 mt-2">
                {new Date(session.scheduled_at).toLocaleString("pt-BR")}
              </p>
              <span className="inline-block mt-4 px-3 py-1 bg-purple-900/50 text-purple-200 rounded-full text-sm">
                {session.status}
              </span>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}