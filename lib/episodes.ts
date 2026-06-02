export interface Episode {
  id: number
  number: number
  title: string
  duration: string
  videoUrl: string
  thumb: string
}

export interface Show {
  id: number
  title: string
  rating: number
  img: string
  episodes: Episode[]
}

export interface CastMember {
  name: string
  role: string
}

export const EPISODES_TANGERINE: Episode[] = [
  { id: 1, number: 1, title: "A Fruitful Beginning", duration: "58 min", videoUrl: "https://mega.nz/embed/uK5lSY6A#3pJ8wnLvl1MxuRgcSwq32fKlb1KK2SJTdxt-MEjFssk", thumb: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=200&auto=format" },
  { id: 2, number: 2, title: "Seeds of Change", duration: "62 min", videoUrl: "https://mega.nz/embed/rKoHFZqT#RIgDP6INPQOqiUlgsqryB0dO_QX5aFLzmM33L3L-6NE", thumb: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=200&auto=format" },
  { id: 3, number: 3, title: "Harvest Moon", duration: "55 min", videoUrl: "https://mega.nz/embed/faRTAZSB#P7FtJuvOOW70j2O9_ojnJC6dfr0LgPL1KcMMncRzJr8", thumb: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=200&auto=format" },
  { id: 4, number: 4, title: "Bitter Sweetness", duration: "60 min", videoUrl: "https://mega.nz/embed/XT4WzBgI#AfM-08lwJ0LJ2jh5mDOVHp-w10LN8fdifd3fy-1ebsM", thumb: "https://images.unsplash.com/photo-1516685013546-8c2b4cf4a96a?w=200&auto=format" },
  { id: 5, number: 5, title: "The Orchard Secret", duration: "64 min", videoUrl: "https://mega.nz/embed/iepgiBhL#6AOMqRqi1wkvg9Zr5eBatJziiAMiRJ4OuhIWrM-4SEE", thumb: "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?w=200&auto=format" },
  { id: 6, number: 6, title: "Falling Petals", duration: "57 min", videoUrl: "https://mega.nz/embed/CfIAEKTK#fXGjkheoMMkDHvCTM91jrb1LIBr9ZQPPF6zNqPl5iXo", thumb: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=200&auto=format" },
  { id: 7, number: 7, title: "Tangerine Sunrise", duration: "70 min", videoUrl: "https://mega.nz/embed/OPxmXYLK#G3oOvIJ6X70fe5zdiJ1V_udK02AYa5WkG-4ahTyd6z8", thumb: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200&auto=format" },
  { id: 8, number: 8, title: "Crossroads", duration: "61 min", videoUrl: "https://mega.nz/embed/WCoxhI6L#aw9Z4rK0YQBUZbc2PdN0OtaK81zckrI-kOnN87cwVKo", thumb: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=200&auto=format" },
  { id: 9, number: 9, title: "Hidden Roots", duration: "59 min", videoUrl: "https://mega.nz/embed/2TYhQZqR#bQ6hKUYts2KOSKixZd_nToSXGMlFMsSkE0iPnYMGfIw", thumb: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=200&auto=format" },
  { id: 10, number: 10, title: "A Mother's Promise", duration: "63 min", videoUrl: "https://mega.nz/embed/jaIFkIhZ#Ypd-faIeCHr80MJRtKwCGfGk2CCKhi1ZRv30e0-Fbws", thumb: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=200&auto=format" },
  { id: 11, number: 11, title: "The Letter", duration: "56 min", videoUrl: "https://mega.nz/embed/6KJnRRqK#5SK590tXaiXFdC14DeSSFGtZdfj6xZYDFZjxbVlukhA", thumb: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=200&auto=format" },
  { id: 12, number: 12, title: "Farewell, Winter", duration: "66 min", videoUrl: "https://mega.nz/embed/vaAmxAqR#HqnwW0F00EqZDc3tFaiGV8REkD-AC8rycHTcA9qM_90", thumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=200&auto=format" },
  { id: 13, number: 13, title: "New Beginnings", duration: "58 min", videoUrl: "https://mega.nz/embed/mTp2GTjS#RCsyRkT5F4OkMR3EWRPioWHFMswvURsTut0EfNdaoUY", thumb: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=200&auto=format" },
  { id: 14, number: 14, title: "The Gathering", duration: "62 min", videoUrl: "https://mega.nz/embed/HC4igYrD#FqsKMn2QlpUm3ITMfWxndPHIkV8NowDcWpZbK05j2oA", thumb: "https://images.unsplash.com/photo-1441974231531-c622288db4a5?w=200&auto=format" },
  { id: 15, number: 15, title: "Before Sunrise", duration: "60 min", videoUrl: "https://mega.nz/embed/uCByWJ5a#NXnYP9aThwzS0Bsk2ww97InQK32rMY1UF1wM0SM5OtY", thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=200&auto=format" },
  { id: 16, number: 16, title: "The Tangerine Grove (Finale)", duration: "75 min", videoUrl: "https://mega.nz/embed/mLwlzabT#gSjkO2aElHUCovT8VusYk8GP4FKKYLc4KU2tE86Htrk", thumb: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=200&auto=format" }
]

export const MAIN_SHOW: Show = {
  id: 1,
  title: "When Life Gives You Tangerines",
  rating: 4.9,
  img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&auto=format",
  episodes: EPISODES_TANGERINE
}

export const castMembers: CastMember[] = [
  { name: "Kim Hye-soo", role: "Hae-won" },
  { name: "Park Hae-il", role: "Dong-ho" },
  { name: "Lee Re", role: "Young Hae-won" },
  { name: "Won Jin-ah", role: "Soo-ji" }
]
