"use client"

import { useState, useEffect, useCallback } from "react"
import { Crown, Palette, User, Play, Forward, SkipForward, Heart, X, ArrowLeft, Star, Users, List, Flame, History } from "lucide-react"
import { EPISODES_TANGERINE, MAIN_SHOW, castMembers, type Episode } from "@/lib/episodes"
import { useToast } from "@/components/toast-provider"

type Theme = "dark-theme" | "light-theme" | "amoled-theme"

export default function StreamingPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState<Theme>("dark-theme")
  const [quality, setQuality] = useState("Auto")
  const [currentVideoId, setCurrentVideoId] = useState<number | null>(null)
  const [isLiked, setIsLiked] = useState(false)
  const [continueWatching, setContinueWatching] = useState<Array<{ episodeIdx: number; progress: number }>>([])
  const { showToast } = useToast()

  // Load theme and continue watching from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("app_theme_indhu") as Theme | null
    if (savedTheme) setTheme(savedTheme)
    
    const savedContinue = localStorage.getItem("continueWatching_tangerine_full")
    if (savedContinue) {
      try {
        setContinueWatching(JSON.parse(savedContinue))
      } catch {
        // ignore parse errors
      }
    }
  }, [])

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme
  }, [theme])

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Cycle through themes
  const cycleTheme = () => {
    const themes: Theme[] = ["dark-theme", "light-theme", "amoled-theme"]
    const currentIndex = themes.indexOf(theme)
    const nextTheme = themes[(currentIndex + 1) % 3]
    setTheme(nextTheme)
    localStorage.setItem("app_theme_indhu", nextTheme)
    showToast(`Theme: ${nextTheme.replace("-theme", "").toUpperCase()}`)
  }

  // Save progress to continue watching
  const saveProgress = useCallback((episodeIdx: number, progress: number) => {
    setContinueWatching(prev => {
      const existing = prev.find(c => c.episodeIdx === episodeIdx)
      let updated
      if (existing) {
        updated = prev.map(c => c.episodeIdx === episodeIdx ? { ...c, progress } : c)
      } else {
        updated = [...prev, { episodeIdx, progress }].slice(-20)
      }
      localStorage.setItem("continueWatching_tangerine_full", JSON.stringify(updated))
      return updated
    })
  }, [])

  // Open video
  const openVideo = (episodeId: number) => {
    setCurrentVideoId(episodeId)
    // Simulate saving progress after 60 seconds
    setTimeout(() => {
      saveProgress(episodeId - 1, 25)
    }, 60000)
  }

  // Close video
  const closeVideo = () => {
    setCurrentVideoId(null)
  }

  // Next episode
  const nextEpisode = () => {
    if (currentVideoId && currentVideoId < EPISODES_TANGERINE.length) {
      setCurrentVideoId(currentVideoId + 1)
    } else {
      showToast("You've reached the final episode!")
    }
  }

  // Skip intro
  const skipIntro = () => {
    showToast("Intro skipped (simulated)")
  }

  // Like video
  const toggleLike = () => {
    setIsLiked(!isLiked)
    showToast(isLiked ? "Removed from favorites" : "Added to favorites")
  }

  // Quality change
  const handleQualityChange = (newQuality: string) => {
    setQuality(newQuality)
    showToast(`Quality: ${newQuality}`)
  }

  const currentEpisode = currentVideoId ? EPISODES_TANGERINE.find(ep => ep.id === currentVideoId) : null

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <header
        className={`fixed top-0 w-full z-[1000] transition-all duration-300 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-xl py-3"
            : "bg-gradient-to-b from-black/80 to-transparent py-4"
        }`}
      >
        <div className="flex items-center justify-between px-[4%] flex-wrap gap-2">
          <div className="text-xl md:text-2xl font-extrabold bg-gradient-to-br from-primary to-red-400 bg-clip-text text-transparent flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            INDHU-VIJAY
          </div>
          
          <nav className="hidden md:flex gap-4 items-center">
            <button onClick={closeVideo} className="text-secondary-foreground hover:text-primary transition-colors text-sm font-medium">Home</button>
            <button onClick={closeVideo} className="text-secondary-foreground hover:text-primary transition-colors text-sm font-medium">Trending</button>
            <span className="text-secondary-foreground text-sm font-medium cursor-pointer hover:text-primary">My List</span>
            <span className="text-secondary-foreground text-sm font-medium cursor-pointer hover:text-primary">New</span>
          </nav>
          
          <div className="flex gap-3 items-center flex-wrap">
            <select
              value={quality}
              onChange={(e) => handleQualityChange(e.target.value)}
              className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs border-none cursor-pointer"
            >
              <option value="Auto">Auto</option>
              <option value="720p">720p</option>
              <option value="1080p">1080p</option>
            </select>
            <button onClick={cycleTheme} className="p-2 text-foreground hover:text-primary transition-colors">
              <Palette className="w-5 h-5" />
            </button>
            <button className="p-2 text-foreground hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Video Page Overlay */}
      {currentVideoId && currentEpisode && (
        <div className="fixed inset-0 bg-black z-[2000] flex flex-col overflow-y-auto">
          <button
            onClick={closeVideo}
            className="fixed top-3 right-5 bg-black/60 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center text-foreground hover:bg-primary transition-colors z-[2100]"
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Video Player */}
          <div className="w-full bg-black">
            <iframe
              src={currentEpisode.videoUrl}
              className="w-full aspect-video border-none"
              allowFullScreen
            />
          </div>
          
          {/* Video Info */}
          <div className="p-4 bg-card flex-1">
            <h2 className="text-xl font-semibold mb-2 text-card-foreground">
              {MAIN_SHOW.title}{" "}
              <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full ml-2">
                S1:E{currentEpisode.number} - {currentEpisode.title}
              </span>
            </h2>
            
            {/* Actions */}
            <div className="flex gap-3 my-4 flex-wrap">
              <button
                onClick={skipIntro}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Forward className="w-4 h-4" /> Skip Intro
              </button>
              <button
                onClick={nextEpisode}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <SkipForward className="w-4 h-4" /> Next Episode
              </button>
              <button
                onClick={toggleLike}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-current text-primary" : ""}`} /> Like
              </button>
              <span className="bg-secondary px-3 py-2 rounded-full text-xs text-secondary-foreground">
                {quality}
              </span>
            </div>
            
            {/* Cast */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-card-foreground">
                <Users className="w-4 h-4" /> Cast
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {castMembers.map((member, idx) => (
                  <div key={idx} className="bg-secondary p-3 rounded-lg">
                    <div className="font-medium text-sm text-secondary-foreground">{member.name}</div>
                    <div className="text-xs text-muted-foreground">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Episodes List */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-card-foreground">
                <List className="w-4 h-4" /> All 16 Episodes
              </h4>
              <div className="flex flex-col gap-2">
                {EPISODES_TANGERINE.map((ep) => (
                  <button
                    key={ep.id}
                    onClick={() => setCurrentVideoId(ep.id)}
                    className={`bg-secondary rounded-lg p-3 flex items-center justify-between hover:bg-primary hover:text-primary-foreground transition-all text-left ${
                      ep.id === currentVideoId ? "border-l-4 border-primary bg-secondary/80" : ""
                    }`}
                  >
                    <span className="font-bold min-w-[45px] text-secondary-foreground">E{ep.number}</span>
                    <span className="flex-1 ml-2 text-secondary-foreground">{ep.title}</span>
                    <span className="text-xs text-muted-foreground mr-2">{ep.duration}</span>
                    <Play className="w-4 h-4 text-primary" />
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={closeVideo}
              className="text-primary text-sm hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={currentVideoId ? "hidden" : ""}>
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[85vh] min-h-[450px] flex items-center px-[5%] overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover z-0 animate-black-fade-in"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="https://imdb-video.media-imdb.com/vi425117977/1434659607842-pgv4ql-1742822567775.mp4?Expires=1779980119&Signature=r06PGIUEbUYGxpszY4Ymow9Sa90lmWYUxVQ8fSROM2Q~z9ewmS-7P60yzR-SGc9atDW-jLq43KXKYAoCxTt28xiHMeAXBaFo2rZWzEsSZUJr1ADOPUjYyHmSQNK-qYx3ZTFw5nA1fxIlWbqNkAzDrhgsOpS~GImF~UDIOO~NiF46KYAGsMQ-TgyvMXZi5gwKRm6D~cLcL~0yCKorORMAsOE136kqGRLEAB0YlvzKg3zwxAT~KQHqDeUAN8hDOP7ylCantmSi6sX7TG8BrOThqQw3XH4e2h3Dza-WzoJDA2kA06EY7Lz6bcUQHvfsiu-PKESzvs2UbYKeDYMAyd4siQ__&Key-Pair-Id=APKAIFLZBVQZ24NQH3KA" type="video/mp4" />
          </video>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 via-30% to-black/40 to-60% z-[1] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-background to-transparent z-[1] pointer-events-none" />
          
          {/* Content */}
          <div className="relative z-[2] max-w-full animate-fade-up">
            <h1 className="text-2xl md:text-5xl font-bold tracking-tight mb-2 text-white drop-shadow-lg">
              When Life Gives You <span className="text-accent">Tangerines</span>
            </h1>
            <p className="text-sm md:text-base text-white/90 mb-4 leading-relaxed max-w-lg drop-shadow-md">
              Complete 16-episode season. A heartwarming journey of love, loss, and unexpected sweetness.
            </p>
            <div className="flex gap-3 flex-wrap mt-4">
              <button
                onClick={() => openVideo(1)}
                className="px-5 py-2 md:px-6 md:py-3 bg-white text-black font-semibold rounded-lg flex items-center gap-2 hover:bg-primary hover:text-white transition-all hover:scale-105"
              >
                <Play className="w-5 h-5" /> Play S1:E1
              </button>
            </div>
          </div>
        </section>

        {/* Continue Watching Row */}
        {continueWatching.length > 0 && (
          <section className="px-[4%] py-6">
            <div className="flex items-baseline gap-3 mb-4">
              <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2 text-foreground">
                <History className="w-5 h-5" /> Continue Watching
              </h2>
            </div>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 cursor-grab">
              {continueWatching.map((item) => {
                const episode = EPISODES_TANGERINE[item.episodeIdx]
                if (!episode) return null
                return (
                  <ShowCard
                    key={item.episodeIdx}
                    episode={episode}
                    progress={item.progress}
                    onClick={() => openVideo(episode.id)}
                  />
                )
              })}
            </div>
          </section>
        )}

        {/* Trending Row */}
        <section className="px-[4%] py-6">
          <div className="flex items-baseline gap-3 mb-4">
            <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2 text-foreground">
              <Flame className="w-5 h-5" /> Trending Now
            </h2>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 cursor-grab">
            <ShowCard
              episode={EPISODES_TANGERINE[0]}
              showRating={MAIN_SHOW.rating}
              showTitle={MAIN_SHOW.title}
              onClick={() => openVideo(1)}
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`bg-background border-t border-border py-6 px-[4%] text-center text-xs text-muted-foreground ${currentVideoId ? "hidden" : ""}`}>
        © 2025 INDHU-VIJAY — 16 episodes | Netflix-style streaming experience
      </footer>
    </div>
  )
}

interface ShowCardProps {
  episode: Episode
  progress?: number
  showRating?: number
  showTitle?: string
  onClick: () => void
}

function ShowCard({ episode, progress, showRating, showTitle, onClick }: ShowCardProps) {
  return (
    <div
      onClick={onClick}
      className="min-w-[120px] w-[120px] md:min-w-[200px] md:w-[200px] rounded-lg bg-card overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl flex-shrink-0 relative"
    >
      <img
        src={episode.thumb}
        alt={episode.title}
        className="w-full h-[170px] md:h-[280px] object-cover"
        loading="lazy"
      />
      {typeof progress === "number" && (
        <div className="absolute bottom-[60px] left-0 w-full h-[3px] bg-white/30">
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      )}
      <div className="p-2 bg-gradient-to-t from-card to-card/90">
        <div className="font-medium text-xs md:text-sm text-card-foreground truncate">
          {showTitle || `Ep ${episode.number}`}
          {typeof progress === "number" && ` • ${Math.round(progress)}%`}
        </div>
        {showRating && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            {showRating}
          </div>
        )}
      </div>
    </div>
  )
}
