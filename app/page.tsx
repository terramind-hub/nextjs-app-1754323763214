'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import MainContent from '@/components/MainContent'
import MusicPlayer from '@/components/MusicPlayer'
import { useMusicContext } from '@/contexts/MusicContext'

export default function HomePage() {
  const [currentView, setCurrentView] = useState('home')
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null)
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null)
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const { currentSong } = useMusicContext()

  const handleViewChange = (view: string, id?: string) => {
    setCurrentView(view)
    setSelectedPlaylist(null)
    setSelectedAlbum(null)
    setSelectedArtist(null)
    
    if (view === 'playlist' && id) {
      setSelectedPlaylist(id)
    } else if (view === 'album' && id) {
      setSelectedAlbum(id)
    } else if (view === 'artist' && id) {
      setSelectedArtist(id)
    }
  }

  return (
    <div className="h-screen bg-black flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentView={currentView} 
          onViewChange={handleViewChange}
        />
        <MainContent 
          currentView={currentView}
          selectedPlaylist={selectedPlaylist}
          selectedAlbum={selectedAlbum}
          selectedArtist={selectedArtist}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onViewChange={handleViewChange}
        />
      </div>
      {currentSong && (
        <MusicPlayer />
      )}
    </div>
  )
}